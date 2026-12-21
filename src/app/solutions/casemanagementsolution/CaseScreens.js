"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { useLenis } from "lenis/react";

const screens = [
  { name: "Dashboard", src: "/Images/cms-dash.png", width: 1826, height: 964, alt: "IGC case management dashboard showing case statistics and reporting" },
  { name: "Case intake", src: "/Images/cms-case-intake.png", width: 1221, height: 686, alt: "IGC case intake form for recording a complaint and its details" },
];
export default function CaseScreens() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const lenis = useLenis();
  const screen = screens[selected];
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    const previousRoot = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    // Let the site's Lenis autoToggle follow the root's actual lock state.
    // Restoring CSS directly also handles closing before its transition ends.
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      document.documentElement.style.overflow = previousRoot;
      lenis?.resize();
    };
  }, [open, lenis]);
  function enlarge() { dialog.current.showModal(); setOpen(true); }
  return <div className="case-screen">
    <div className="case-screen-controls" role="group" aria-label="Choose a system preview">{screens.map((item, index) => <button type="button" key={item.name} aria-pressed={selected === index} aria-controls="case-screen-image" onClick={() => setSelected(index)}>{item.name}</button>)}</div>
    <button className="case-screen-image" id="case-screen-image" type="button" onClick={enlarge} aria-label={`Enlarge ${screen.name.toLowerCase()} screenshot`}><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} priority sizes="(max-width: 900px) 100vw, 58vw" /><span><Expand size={17} aria-hidden="true" />View larger</span></button>
    <p className="case-screen-caption">The system, in practice.<span>IGC Case Management Solution</span></p>
    <dialog ref={dialog} className="case-image-dialog" data-lenis-prevent aria-labelledby="case-dialog-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="case-dialog-heading"><h2 id="case-dialog-title">{screen.name}</h2><button type="button" onClick={() => dialog.current.close()} aria-label="Close screenshot"><X size={24} aria-hidden="true" /></button></div><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="95vw" />
    </dialog>
  </div>;
}
