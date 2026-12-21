"use client";
import { ArrowDown } from "lucide-react";
import { useLenis } from "lenis/react";
import { hashTarget, scrollToSection } from "../../lib/sectionScroll";

export default function GrantJourney({ stages }) {
  const lenis = useLenis();
  function jump(event, hash) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const target = hashTarget(hash);
    if (!target) return;
    event.preventDefault();
    const detail = target.closest("details");
    if (detail) detail.open = true;
    scrollToSection(target, lenis, { hash });
  }
  return <nav className="grant-journey" aria-label="Explore the grant lifecycle"><h2>One grant lifecycle.</h2><p>From the first partnership to the final report.</p><ol>{stages.map((stage, index) => <li key={stage.id}><a href={`#grant-module-${stage.id}`} data-section-jump onClick={event => jump(event, `#grant-module-${stage.id}`)}><span className="grant-stage-number" aria-hidden="true">0{index + 1}</span><span>{stage.title.replace(/ Module$/, "")}</span><ArrowDown size={17} aria-hidden="true" /></a></li>)}</ol></nav>;
}
