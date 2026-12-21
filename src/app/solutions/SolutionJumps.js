"use client";

import { useLenis } from "lenis/react";
import { ArrowDown } from "lucide-react";
import { hashTarget, scrollToSection } from "../lib/sectionScroll";

export default function SolutionJumps({ groups }) {
  const lenis = useLenis();
  function jump(event, hash) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = hashTarget(hash);
    if (!target) return;
    event.preventDefault();
    scrollToSection(target, lenis, { hash });
  }

  return <nav className="solutions-jump" aria-label="Browse solution groups" id="solution-directory">
    {groups.map((group) => <a key={group.id} href={`#${group.id}`} data-section-jump onClick={(event) => jump(event, `#${group.id}`)}><span><strong>{group.label}</strong><span className="solutions-jump-summary">{group.summary}</span></span><ArrowDown size={18} aria-hidden="true" /></a>)}
  </nav>;
}
