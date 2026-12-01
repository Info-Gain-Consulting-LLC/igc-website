"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Expand, X, ArrowUpRight } from "lucide-react";
import { useLenis } from "lenis/react";

const views = [
  { label: "Help desk", width: 602, height: 416, alt: "Example help desk dashboard with ticket status, assignment and issue categories" },
  { label: "Healthcare facilities", width: 1451, height: 822, alt: "Example healthcare dashboard mapping facility distribution and data accuracy" },
  { label: "People analytics", width: 1491, height: 835, alt: "Example people analytics dashboard showing workforce composition and tenure" },
  { label: "Employment analytics", width: 4000, height: 2282, alt: "Example employment dashboard with demographic and education filters" },
];

export default function DashboardGallery({ dashboards }) {
  const [selected, setSelected] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef(null);
  const lenis = useLenis();
  const dashboard = dashboards[selected];
  const view = views[selected];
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
  return <div className="analytics-gallery">
    <div className="analytics-gallery-nav"><div role="group" aria-label="Choose a dashboard example">{views.map((item,index) => <button key={item.label} type="button" aria-pressed={selected === index} aria-controls="analytics-selected-dashboard" onClick={() => setSelected(index)}><span>{item.label}</span><ArrowUpRight size={18} aria-hidden="true" /></button>)}</div><p>Dashboard examples. Choose a view to explore its details.</p></div>
    <div className="analytics-gallery-content" id="analytics-selected-dashboard">
      <button type="button" className="analytics-dashboard-image" onClick={enlarge} aria-label={`Enlarge ${view.label.toLowerCase()} dashboard`}><Image src={dashboard.image} alt={view.alt} width={view.width} height={view.height} style={{ maxWidth: view.width, marginInline: "auto" }} priority={selected === 0} sizes="(max-width: 600px) 100vw, (max-width: 900px) 75vw, 70vw" /><span><Expand size={17} aria-hidden="true" />View larger</span></button>
      <div className="analytics-dashboard-description" aria-live="polite" aria-atomic="true"><h3>{dashboard.title}</h3><p>{dashboard.description}</p><ul>{dashboard.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>
    </div>
    <dialog ref={dialog} className="analytics-image-dialog" data-lenis-prevent aria-labelledby="analytics-dialog-title" onClose={() => setOpen(false)} onClick={event => { if (event.target === event.currentTarget) dialog.current.close(); }}><div className="analytics-dialog-heading"><h2 id="analytics-dialog-title">{dashboard.title}</h2><button type="button" onClick={() => dialog.current.close()} aria-label="Close dashboard"><X size={24} aria-hidden="true" /></button></div><Image src={dashboard.image} alt={view.alt} width={view.width} height={view.height} sizes="95vw" /></dialog>
  </div>;
}
