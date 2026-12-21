"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { useLenis } from "lenis/react";
import Dashboard from "../../../../public/Images/cms-dashboard.png";
import Intake from "../../../../public/Images/cms-case-intake.png";

const screens = [
  { name: "Dashboard", image: Dashboard, alt: "IGC case management dashboard showing case status and reporting" },
  { name: "Case intake", image: Intake, alt: "IGC case intake form for recording a complaint and its details" },
];

export default function IpoaEvidence() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const lenis = useLenis();
  const screen = screens[selected];

  useEffect(() => {
    if (!open) return;
    const previousRoot = document.documentElement.style.overflow;
    const previousBody = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previousRoot;
      document.body.style.overflow = previousBody;
      lenis?.resize();
    };
  }, [open, lenis]);

  return <div className="ipoa-evidence-viewer">
    <div className="ipoa-screen-controls" role="group" aria-label="Choose a system view">
      {screens.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} aria-controls="ipoa-screen" onClick={() => setSelected(index)}>{item.name}</button>)}
    </div>
    <button id="ipoa-screen" className="ipoa-screen" type="button" aria-label={`Enlarge ${screen.name.toLowerCase()} screenshot`} onClick={() => { dialog.current.showModal(); setOpen(true); }}>
      <Image src={screen.image} alt={screen.alt} priority={selected === 0} sizes="(max-width: 900px) 100vw, 60vw" />
      <span><Expand size={17} aria-hidden="true" />View larger</span>
    </button>
    <p className="ipoa-screen-caption">IGC case management system</p>
    <dialog ref={dialog} className="ipoa-image-dialog" data-lenis-prevent aria-labelledby="ipoa-dialog-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}>
      <div className="ipoa-dialog-heading"><h2 id="ipoa-dialog-title">{screen.name}</h2><button type="button" aria-label="Close screenshot" onClick={() => dialog.current.close()}><X size={24} aria-hidden="true" /></button></div>
      <Image src={screen.image} alt={screen.alt} sizes="95vw" />
    </dialog>
  </div>;
}
