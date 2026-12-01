"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { useLenis } from "lenis/react";

const screens = [
  { name: "Request portal", src: "/Images/srms-list.png", width: 1902, height: 945, alt: "IGC service request portal listing requests, assigned officers and their status" },
  { name: "Request form", src: "/Images/srms-form.png", width: 1897, height: 946, alt: "IGC service request form with service category, description and document upload" },
];

export default function ServicePreview() {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const lenis = useLenis();
  const screen = screens[selected];
  useEffect(() => {
    if (!open) return;
    const previousBody = document.body.style.overflow;
    const previousRoot = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBody;
      document.documentElement.style.overflow = previousRoot;
      lenis?.resize();
    };
  }, [open, lenis]);
  function enlarge() { dialog.current.showModal(); setOpen(true); }
  return <div className="service-preview">
    <div className="service-preview-toolbar"><div role="group" aria-label="Choose a system preview">{screens.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} aria-controls="service-preview-image" onClick={() => setSelected(index)}>{item.name}</button>)}</div><span>System preview</span></div>
    <button className="service-preview-image" id="service-preview-image" onClick={enlarge} type="button" aria-label={`Enlarge ${screen.name.toLowerCase()} screenshot`}><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} priority sizes="(max-width: 900px) 100vw, 55vw" /><span><Expand size={16} aria-hidden="true" />View larger</span></button>
    <p className="service-preview-caption">One place to request. One place to follow up.<span>IGC Service Request Management Solution</span></p>
    <dialog ref={dialog} className="service-image-dialog" data-lenis-prevent aria-labelledby="service-dialog-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}><div className="service-dialog-heading"><h2 id="service-dialog-title">{screen.name}</h2><button type="button" onClick={() => dialog.current.close()} aria-label="Close screenshot"><X size={24} aria-hidden="true" /></button></div><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="95vw" /></dialog>
  </div>;
}
