"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { clientOrganizations } from "../data/clientOrganizations";
import "./client-marquee.css";

function ClientMark({ organization, duplicate, index, onInspect }) {
  const image = useRef(null);
  const [status, setStatus] = useState(organization.src ? "loading" : "fallback");

  async function reveal(element) {
    try {
      await element.decode();
      setStatus(element.naturalWidth > 0 ? "loaded" : "fallback");
    } catch {
      setStatus("fallback");
    }
  }

  useEffect(() => {
    // A cached image can finish before hydration attaches its load handler.
    if (image.current?.complete) {
      if (image.current.naturalWidth > 0) reveal(image.current);
      else setStatus("fallback");
    }
  }, []);

  const Mark = duplicate ? "div" : "button";
  return <li className={`client-mark${organization.compact ? " client-mark-compact" : ""}${organization.dark ? " client-mark-dark" : ""}`} data-organization-index={index} data-logo-state={status}>
    <Mark type={duplicate ? undefined : "button"} className="client-mark-inspect" tabIndex={duplicate ? undefined : 0} aria-label={organization.name} onFocus={event => onInspect(index, event.currentTarget.matches(":focus-visible"))} onClick={() => onInspect(index, false)}>{organization.src && status !== "fallback" ? <>
      <span className="client-logo-ghost" aria-hidden="true" />
      {/* Local, small brand assets retain their native proportions inside a reserved slot. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={image} src={organization.src} alt="" draggable={false} width="168" height="76" decoding="async" onLoad={event => reveal(event.currentTarget)} onError={() => setStatus("fallback")} />
    </> : <span className="client-wordmark" aria-label={duplicate ? undefined : organization.name}>{organization.label || organization.name}{organization.context && <span>{organization.context}</span>}</span>}</Mark>
  </li>;
}

export default function ClientMarquee() {
  const [paused, setPaused] = useState(false);
  const [label, setLabel] = useState(null);
  const viewport = useRef(null);
  const track = useRef(null);
  // One position owns autoplay, drag and keyboard seeking. React never rerenders per frame.
  const motion = useRef({ x: 0, width: 0, paused: false, hovered: false, focused: false, reduced: false, dragging: false });
  const gesture = useRef(null);
  const suppressClick = useRef(false);

  function paint() {
    const state = motion.current;
    if (!track.current) return;
    if (state.width > 0) state.x = -(((-state.x % state.width) + state.width) % state.width);
    track.current.style.transform = state.reduced ? "none" : `translate3d(${state.x}px,0,0)`;
  }

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const state = motion.current;
    let frame = 0;
    let previous = 0;
    function measure() {
      state.width = track.current?.firstElementChild.getBoundingClientRect().width || 0;
      paint();
    }
    function tick(time) {
      const delta = previous ? Math.min(time - previous, 48) : 0;
      previous = time;
      if (!state.paused && !state.hovered && !state.focused && !state.dragging && !document.hidden) {
        state.x -= delta * 0.024;
        paint();
      }
      frame = requestAnimationFrame(tick);
    }
    function configure() {
      cancelAnimationFrame(frame);
      state.reduced = preference.matches;
      previous = 0;
      measure();
      if (!state.reduced) frame = requestAnimationFrame(tick);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(viewport.current);
    configure();
    preference.addEventListener("change", configure);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); preference.removeEventListener("change", configure); };
  }, []);

  function inspect(index, keyboard = false) {
    setLabel(clientOrganizations[index].name);
    if (keyboard) {
      motion.current.focused = true;
      if (!motion.current.reduced) {
        const item = track.current.firstElementChild.children[index];
        motion.current.x = -item.offsetLeft;
        paint();
      }
    }
  }

  function startDrag(event) {
    if (motion.current.reduced || (event.pointerType === "mouse" && event.button !== 0)) return;
    gesture.current = { id: event.pointerId, startX: event.clientX, startY: event.clientY, lastX: event.clientX };
    suppressClick.current = false;
    // Retain fast mouse drags even if the first move leaves the viewport.
    if (event.pointerType === "mouse") viewport.current.setPointerCapture(event.pointerId);
  }
  function moveDrag(event) {
    const drag = gesture.current;
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.startX;
    const dy = event.clientY - drag.startY;
    if (!motion.current.dragging) {
      // Leave vertical gestures to the browser; only capture a clear horizontal drag.
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) { gesture.current = null; return; }
      if (Math.abs(dx) < 8) return;
      viewport.current.setPointerCapture(event.pointerId);
      motion.current.dragging = true;
      viewport.current.dataset.dragging = "true";
      setLabel(null);
    }
    motion.current.x += event.clientX - drag.lastX;
    drag.lastX = event.clientX;
    paint();
  }
  function endDrag(event) {
    if (gesture.current?.id !== event.pointerId) return;
    const wasDragging = motion.current.dragging;
    gesture.current = null;
    motion.current.dragging = false;
    viewport.current.dataset.dragging = "false";
    if (viewport.current.hasPointerCapture(event.pointerId)) viewport.current.releasePointerCapture(event.pointerId);
    if (wasDragging) {
      suppressClick.current = true;
      // A completed scrub resumes even while the pointer remains over the track.
      motion.current.hovered = false;
      motion.current.focused = false;
      setLabel(null);
    }
  }

  return <section className="home-clients home-container" aria-label="Selected client organizations">
    <div className="client-marquee-intro"><p>In good company.<span>A few of the organizations we work with.</span></p>
      <button type="button" className="client-marquee-toggle" aria-pressed={paused} aria-controls="client-marquee-track" onClick={() => { motion.current.paused = !motion.current.paused; setPaused(motion.current.paused); }}>{paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{paused ? "Resume logos" : "Pause logos"}</span></button>
    </div>
    <div className="client-marquee-shell">
      <div ref={viewport} className="client-marquee" role="region" aria-label="Client logos. Drag horizontally to browse, or focus a logo to show its name."
        onPointerEnter={event => { motion.current.hovered = event.pointerType !== "touch"; }}
        onPointerLeave={event => { motion.current.hovered = false; if (event.pointerType !== "touch" && !motion.current.focused) setLabel(null); }}
        onPointerOver={event => { const item = event.target.closest("[data-organization-index]"); if (item && !motion.current.dragging) inspect(Number(item.dataset.organizationIndex)); }}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) { motion.current.focused = false; setLabel(null); } }}
        onKeyDown={event => { if (event.key === "Escape") setLabel(null); }}
        onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
        onClickCapture={event => { if (suppressClick.current) { event.preventDefault(); event.stopPropagation(); suppressClick.current = false; } }}>
        <div ref={track} className="client-marquee-track" id="client-marquee-track">
          {[false, true].map(duplicate => <ul className="client-marquee-group" key={String(duplicate)} aria-label={duplicate ? undefined : "Organizations"} aria-hidden={duplicate ? "true" : undefined}>{clientOrganizations.map((organization, index) => <ClientMark key={organization.name} organization={organization} duplicate={duplicate} index={index} onInspect={inspect} />)}</ul>)}
        </div>
      </div>
      <div className="client-marquee-name" aria-hidden="true">{label}</div>
    </div>
  </section>;
}
