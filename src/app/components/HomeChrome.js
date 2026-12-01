"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import WebsiteFooter from "./WebsiteFooter";
import { ArrowUpRight, Menu, X } from "lucide-react";

const currentDesignRoutes = ["/", "/careers", "/careers/1", "/careers/2", "/careers/3", "/aboutus", "/casestudies", "/casestudies/ipoa", "/casestudies/kentrade", "/casestudies/mowassco", "/solutions", "/solutions/casemanagementsolution", "/solutions/bidandcontractsolution", "/solutions/subdelegationandgrantssolution", "/solutions/servicerequestsolution", "/solutions/lawpro360", "/solutions/cargoforward360", "/solutions/businessprocessimprovement", "/solutions/ictinfrastructure", "/solutions/dataanalyticsandvisualization"];
// Unknown routes use the current chrome too, so the shared 404 stays on brand.
// Retain the original chrome on the remaining, explicitly known legacy pages.
const legacyDesignRoutes = ["/solutions/businessprocessimprovement/ai-risk-readiness-assessment", "/solutions/businessprocessimprovement/healthcare-ai-governance-assessment"];
function usesCurrentDesign(pathname) { return currentDesignRoutes.includes(pathname) || !legacyDesignRoutes.includes(pathname); }
export function SiteHeader() { return usesCurrentDesign(usePathname()) ? <HomeNav /> : <Navbar />; }
export function SiteFooter() { return <WebsiteFooter />; }

export function HomeNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event) => {
      if (!header.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return <header ref={header} data-site-header className="home-header"><a className="home-skip" href="#main-content">Skip to content</a><div className="home-nav-inner"><Link href="/" aria-label="Info Gain Consulting home"><Image src="/igclogo.svg" alt="Info Gain Consulting" width={180} height={66} priority /></Link><button ref={toggle} type="button" className="home-menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="home-navigation" onClick={() => setOpen(!open)}>{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button><nav id="home-navigation" aria-label="Main navigation" className={`home-nav-links ${open ? "is-open" : ""}`} onClick={() => setOpen(false)}><Link href="/solutions" aria-current={pathname === "/solutions" ? "page" : undefined}>Our solutions</Link><Link href="/casestudies" aria-current={pathname === "/casestudies" ? "page" : undefined}>Our work</Link><Link href="/aboutus" aria-current={pathname === "/aboutus" ? "page" : undefined}>About IGC</Link><Link href="/insights" aria-current={pathname === "/insights" || pathname.startsWith("/insights/") ? "page" : undefined}>Insights</Link><Link href="/careers" aria-current={pathname === "/careers" ? "page" : undefined}>Careers</Link><Link href="/#contact" className="home-nav-contact">Let’s talk <ArrowUpRight size={17} aria-hidden="true" /></Link></nav></div></header>;
}
