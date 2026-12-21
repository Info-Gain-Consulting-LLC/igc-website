import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import { WEBSITE_HOST_URL } from "../lib/constants";
import { termsIntroduction, termsSections } from "./termsContent";
import "../home.css";
import "../privacypolicy/privacy.css";

const title = "Terms and Conditions | Info Gain Consulting";
const description = "Terms and conditions of use for the IGC Contract Management System.";
const canonical = `${WEBSITE_HOST_URL}/terms-and-conditions`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/igcmeta.png`] },
};

function TermsLinks() {
  return termsSections.map(section => <a href={`#${section.id}`} key={section.id}>{section.label}<ArrowDown size={14} aria-hidden="true" /></a>);
}

export default function TermsAndConditions() {
  return <main className="igc-home privacy-page" id="main-content">
    <section className="privacy-hero home-container" aria-labelledby="terms-title">
      <nav className="privacy-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Terms and conditions</span></nav>
      <div className="privacy-opening"><h1 id="terms-title">Terms and conditions</h1><div><p>IGC Contract Management System</p><p className="privacy-effective">Effective date: 01/04/2025</p><p className="privacy-date-clarification">The day and month order needs confirmation. <a href="#terms-contact">Ask about this date</a>.</p><a className="privacy-scope-link" href="#terms-contact">Terms contact: skioko@infogainconsulting.com<ArrowDown size={14} aria-hidden="true" /></a></div></div>
    </section>
    <div className="privacy-reading-layout home-container">
      <aside className="privacy-sidebar">
        <nav className="privacy-desktop-index" aria-label="Terms sections"><p>On this page</p><TermsLinks /></nav>
        <details className="privacy-mobile-index"><summary>On this page<ChevronDown size={19} aria-hidden="true" /></summary><nav aria-label="Terms sections"><TermsLinks /></nav></details>
      </aside>
      <article className="privacy-document" aria-label="IGC Contract Management System Terms and Conditions of use">
        <p className="privacy-introduction">{termsIntroduction}</p>
        {termsSections.map(section => <section id={section.id} key={section.id} tabIndex={-1} aria-labelledby={`${section.id}-title`}>
          <h2 id={`${section.id}-title`}>{section.title}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.id === "terms-contact" && <p className="privacy-contact-context">This contact is listed for questions and support relating to the IGC Contract Management System terms. The separate privacy policy names the Case Management Solution; these documents do not explain whether that policy also applies to the Contract Management System.</p>}
          {section.items && <ul>{section.items.map(item => <li key={item}>{item}</li>)}</ul>}
          {section.id === "terms-contact" && <address className="privacy-contact-details"><p>Info Gain Consulting</p><a href="mailto:skioko@infogainconsulting.com">Email: skioko@infogainconsulting.com</a><a href="tel:+254727140583">Phone: +254 (727) 140-583</a><a href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA" target="_blank" rel="noopener noreferrer">Parkside Villas<br />Muthaiga North Road<br />Nairobi, Kenya<span className="privacy-map-hint">Open map (opens in a new tab)<ArrowUpRight size={15} aria-hidden="true" /></span></a></address>}
        </section>)}
      </article>
    </div>
  </main>;
}
