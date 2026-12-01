"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { useLenis } from "lenis/react";

const screens = [
  { name: "Dashboard", src: "/Images/bcms-dashboard.png", width: 1479, height: 935, alt: "IGC contract management dashboard showing contracts by department, type and status" },
  { name: "Contract view", src: "/Images/bcms-contract.png", width: 1280, height: 720, alt: "IGC active contracts list showing vendors, contract dates, managers and status" },
];

export default function BidPreview() {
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
  return <div className="bid-preview">
    <div className="bid-preview-toolbar"><div role="group" aria-label="Choose a system preview">{screens.map((item, index) => <button key={item.name} type="button" aria-pressed={selected === index} aria-controls="bid-preview-image" onClick={() => setSelected(index)}>{item.name}</button>)}</div><span>System preview</span></div>
    <button className="bid-preview-image" id="bid-preview-image" onClick={enlarge} type="button" aria-label={`Enlarge ${screen.name.toLowerCase()} screenshot`}><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} priority sizes="(max-width: 900px) 100vw, 55vw" /><span><Expand size={16} aria-hidden="true" />View larger</span></button>
    <p className="bid-preview-caption">See the status. Follow the detail.<span>IGC Bid and Contract Management Solution</span></p>
    <dialog ref={dialog} className="bid-image-dialog" data-lenis-prevent aria-labelledby="bid-dialog-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}><div className="bid-dialog-heading"><h2 id="bid-dialog-title">{screen.name}</h2><button type="button" onClick={() => dialog.current.close()} aria-label="Close screenshot"><X size={24} aria-hidden="true" /></button></div><Image src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} sizes="95vw" /></dialog>
  </div>;
}
