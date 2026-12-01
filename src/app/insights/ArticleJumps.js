"use client";

import { useLenis } from "lenis/react";
import { hashTarget, scrollToSection } from "../lib/sectionScroll";
import { ArrowDown, ChevronDown } from "lucide-react";

export default function ArticleJumps({ headings }) {
  const lenis = useLenis();
  function jump(event,hash) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = hashTarget(hash);
    if (!target) return;
    event.preventDefault();
    scrollToSection(target,lenis,{hash});
  }
  const links = () => headings.map(heading => <a data-section-jump href={`#${heading.id}`} key={heading.id} onClick={event => jump(event,`#${heading.id}`)}>{heading.navigationLabel || heading.text}<ArrowDown size={14} aria-hidden="true" /></a>);
  return <><nav className="insight-jumps insight-jumps-desktop" aria-label="Article sections"><p>In this article</p>{links()}</nav><details className="insight-mobile-toc"><summary>In this article<ChevronDown size={18} aria-hidden="true" /></summary><nav className="insight-jumps" aria-label="Article sections">{links()}</nav></details></>;
}
