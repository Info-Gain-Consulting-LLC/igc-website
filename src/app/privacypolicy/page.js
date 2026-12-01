import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { WEBSITE_HOST_URL } from "../lib/constants";
import { policyIntroduction, policySections } from "./policyContent";
import "../home.css";
import "./privacy.css";

const title = "Privacy Policy | Info Gain Consulting";
const description = "Privacy policy for the Info Gain Case Management Solution.";
const canonical = `${WEBSITE_HOST_URL}/privacypolicy`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/igcmeta.png`] },
};

function PolicyLinks() {
  return policySections.map(section => <a href={`#${section.id}`} key={section.id}>{section.label}<ArrowDown size={14} aria-hidden="true" /></a>);
}

export default function PrivacyPolicy() {
  return <main className="igc-home privacy-page" id="main-content">
    <section className="privacy-hero home-container" aria-labelledby="privacy-title">
      <nav className="privacy-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Privacy policy</span></nav>
      <div className="privacy-opening"><h1 id="privacy-title">Privacy policy</h1><div><p>Info Gain Case Management Solution</p><p className="privacy-effective">Effective from <time dateTime="2023-04-19">19 April 2023</time></p><a className="privacy-scope-link" href="#policy-contact">Policy contact: ask@momentum.biz<ArrowDown size={14} aria-hidden="true" /></a></div></div>
    </section>
    <div className="privacy-reading-layout home-container">
      <aside className="privacy-sidebar">
        <nav className="privacy-desktop-index" aria-label="Policy sections"><p>On this page</p><PolicyLinks /></nav>
        <details className="privacy-mobile-index"><summary>On this page<ChevronDown size={19} aria-hidden="true" /></summary><nav aria-label="Policy sections"><PolicyLinks /></nav></details>
      </aside>
      <article className="privacy-document" aria-label="Info Gain Consulting Privacy Policy">
        <div className="privacy-overview"><h2>In brief</h2><p>This policy explains how information is collected, used and protected in the Info Gain Case Management Solution.</p><details className="privacy-full-introduction"><summary>Read the full introduction<ChevronDown size={17} aria-hidden="true" /></summary><p>{policyIntroduction}</p></details></div>
        {policySections.map(section => <section id={section.id} key={section.id} tabIndex={-1} aria-labelledby={`${section.id}-title`}>
          <h2 id={`${section.id}-title`}>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.id === "policy-contact" && <p className="privacy-contact-context">This is the contact listed for the Case Management Solution privacy policy. The policy does not explain the relationship between ask@momentum.biz and Info Gain Consulting.</p>}
          {section.items && <ul>{section.items.map(item => <li key={item.text}>{item.label && <strong>{item.label}</strong>}{item.text}</li>)}</ul>}
          {section.id === "policy-contact" && <address className="privacy-contact-details"><a href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA" target="_blank" rel="noopener noreferrer">Parkside Villas<br />Muthaiga North Road<br />Nairobi, Kenya<span className="privacy-map-hint">Open map (opens in a new tab)<ArrowUpRight size={15} aria-hidden="true" /></span></a><a href="tel:+1-703-755-0821">+1-703-755-0821</a><a href="mailto:ask@momentum.biz">ask@momentum.biz</a></address>}
        </section>)}
      </article>
    </div>
  </main>;
}
