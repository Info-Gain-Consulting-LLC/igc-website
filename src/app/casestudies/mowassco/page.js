import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import MowasscoLogo from "../../../../public/Images/mowassco.png";
import { departments, challenges, approach, outputs, recommendations, constraints } from "./mowasscoContent";
import "../../home.css";
import "./mowassco.css";

const title = "MOWASSCO case study | Info Gain Consulting";
const description = "Explore IGC’s business process mapping, ERP scope definition and ICT infrastructure work for Mombasa Water Supply and Sanitation Company.";
const canonical = `${WEBSITE_HOST_URL}/casestudies/mowassco`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/mowassco.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/Images/mowassco.png`] },
};
const sections = [["challenge", "The challenge"], ["approach", "Our approach"], ["delivery", "What we delivered"], ["recommendations", "Recommendations"]];

export default function MowasscoCaseStudy() {
  return <main className="igc-home mowassco-page" id="main-content">
    <section className="mw-hero home-container" aria-labelledby="mw-title">
      <nav className="mw-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/casestudies">Case studies</Link><span aria-hidden="true">/</span><span aria-current="page">MOWASSCO</span></nav>
      <div className="mw-opening"><div><p className="mw-intro">Mombasa Water Supply and Sanitation Company</p><h1 id="mw-title">Connected operations.<br />Essential services.</h1></div><p>Business process mapping, ERP specifications and ICT improvements to support the everyday work behind Mombasa’s water and sanitation services.</p></div>
      <div className="mw-facts"><Image src={MowasscoLogo} alt="Mombasa Water Supply and Sanitation Company Limited" sizes="150px" priority /><dl><div><dt>Contracting agency</dt><dd>The World Bank — Kenya Water Security and Climate Resilience Project</dd></div><div><dt>Project focus</dt><dd>Business process improvement, ERP and supporting ICT infrastructure</dd></div></dl></div>
    </section>

    <nav className="mw-jumps home-container" aria-label="In this case study">{sections.map(([id,label]) => <a key={id} href={`#mw-${id}`}>{label}<ArrowDown size={17} aria-hidden="true" /></a>)}</nav>

    <section className="mw-scope home-container" aria-labelledby="mw-scope-title"><div className="mw-scope-intro"><div><p>Project scope</p><h2 id="mw-scope-title">Mapped processes.<br />One ERP scope.</h2></div><p>The project started with documenting core business processes and translating them into specifications for an integrated ERP.</p></div><figure className="mw-process-map"><figcaption>Business processes reviewed and documented</figcaption><ul className="mw-departments">{departments.map(department => <li key={department}>{department}</li>)}</ul><div className="mw-map-connector" aria-hidden="true"><ArrowDown size={23} /></div><div className="mw-erp-scope"><h3>ERP scope and technical specifications</h3><p>Defined around the documented processes and the organization’s operational needs.</p></div><p className="mw-scope-caption">Supported by ICT infrastructure assessment, staff training and change management.</p></figure></section>

    <section className="mw-section mw-challenge home-container" id="mw-challenge" tabIndex={-1} aria-labelledby="mw-challenge-title"><div className="mw-section-heading mw-illustrated-heading"><div><p className="mw-section-label">The challenge</p><h2 id="mw-challenge-title">Growing demand.<br />Systems working apart.</h2><p>As demand for water management grew, MOWASSCO needed to improve its business processes and modernize the infrastructure supporting service delivery.</p></div><figure className="mw-people-scene mw-manual-scene"><Image src="/Images/case-studies/mowassco/manual-workflows.svg" alt="A woman handling paper records beside separate document panels" width={692} height={532} sizes="(max-width: 600px) 90vw, (max-width: 900px) 360px, 32vw" /><figcaption>Manual processes created errors and delays.</figcaption></figure></div><div className="mw-challenge-grid">{challenges.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></section>

    <section className="mw-section mw-approach" id="mw-approach" tabIndex={-1} aria-labelledby="mw-approach-title"><div className="home-container"><div className="mw-section-heading mw-illustrated-heading"><div><p className="mw-section-label">Our approach</p><h2 id="mw-approach-title">Start with the work.<br />Specify what it needs.</h2><p>IGC reviewed the way departments operated, defined the ERP requirements and assessed the infrastructure needed to support them.</p></div><figure className="mw-people-scene mw-planning-scene"><Image src="/Images/case-studies/mowassco/erp-planning.svg" alt="Two colleagues reviewing their work together across a table with a laptop" width={834} height={634} sizes="(max-width: 600px) 90vw, (max-width: 900px) 380px, 35vw" /><figcaption>Reviewing departmental processes to define ERP requirements.</figcaption></figure></div><ol className="mw-approach-steps">{approach.map((item,index) => <li key={item.title}><span aria-hidden="true">0{index+1}</span><h3>{item.title}</h3><p>{item.body}</p></li>)}</ol><details className="mw-constraints"><summary>Delivery constraints<Plus size={19} aria-hidden="true" /></summary><ul>{constraints.map(item => <li key={item}>{item}</li>)}</ul></details></div></section>

    <section className="mw-section mw-delivery home-container" id="mw-delivery" tabIndex={-1} aria-labelledby="mw-delivery-title"><div className="mw-section-heading"><div><p className="mw-section-label">What we delivered</p><h2 id="mw-delivery-title">Processes, systems<br />and people together.</h2></div><p>The documented work spans process definition, ERP scope and integration, infrastructure upgrades, training and adoption support.</p></div><div className="mw-output-list">{outputs.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></section>

    <section className="mw-section mw-recommendations" id="mw-recommendations" tabIndex={-1} aria-labelledby="mw-recommendations-title"><div className="home-container"><div className="mw-section-heading"><div><p className="mw-section-label">Recommendations</p><h2 id="mw-recommendations-title">The priorities behind<br />a dependable operation.</h2></div><p>The case study identifies ERP integration, staff adoption, infrastructure and process mapping as priorities for improving operations.</p></div><div className="mw-recommendation-grid">{recommendations.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div></section>

    <section className="mw-section mw-resources home-container" aria-labelledby="mw-contact-title"><div><p className="mw-section-label">Explore further</p><h2 id="mw-contact-title">Better processes.<br />Dependable services.</h2><p>Explore our business process improvement services, or request the free white paper on Business Process Mapping and IT Consulting.</p><div className="mw-resource-links"><Link href="/solutions/businessprocessimprovement" className="home-text-link">Explore business process improvement<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="mailto:enquiries@infogainconsulting.com?subject=Business%20Process%20Mapping%20and%20IT%20Consulting%20white%20paper" className="home-text-link">Request the white paper<ArrowUpRight size={18} aria-hidden="true" /></a></div></div><div className="mw-contact"><h3>Talk to us about your organization.</h3><Link href="/#contact" className="home-button">Discuss your project<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</a><p>Shadrack Kioko</p><a href="mailto:skioko@infogainconsulting.com">skioko@infogainconsulting.com</a><a href="tel:+254727140583">+254-727-140-583</a></div></section>

    <nav className="mw-more" aria-label="More case studies"><div className="home-container"><Link href="/casestudies" className="home-text-link">All case studies<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/casestudies/kentrade" className="mw-related-study"><span>Related case study</span><strong>KenTrade</strong><ArrowUpRight size={25} aria-hidden="true" /></Link></div></nav>
  </main>;
}
