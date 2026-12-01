import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import IpoaLogo from "../../../../public/Images/clients/ipoa_logo.png";
import IpoaEvidence from "./IpoaEvidence";
import IpoaSystemMap from "./IpoaSystemMap";
import { delivered, services, constraints, outcomes } from "./ipoaContent";
import "../../home.css";
import "./ipoa.css";

const title = "IPOA case study | Info Gain Consulting";
const description = "How IGC connected IPOA’s case management, documents, reporting and infrastructure to support policing oversight in Kenya.";
const canonical = `${WEBSITE_HOST_URL}/casestudies/ipoa`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/ipoa.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/Images/ipoa.png`] },
};

const sections = [["challenge", "The challenge"], ["approach", "Our approach"], ["delivery", "What we delivered"], ["results", "Results"]];

export default function IPOACaseStudy() {
  return <main className="igc-home ipoa-page" id="main-content">
    <section className="ipoa-hero home-container" aria-labelledby="ipoa-title">
      <nav className="ipoa-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/casestudies">Case studies</Link><span aria-hidden="true">/</span><span aria-current="page">IPOA</span></nav>
      <div className="ipoa-opening"><div><p className="ipoa-intro">Independent Policing Oversight Authority</p><h1 id="ipoa-title">Connected casework.<br />Stronger oversight.</h1></div><p>Connecting complaints, investigations, documents and reporting to help IPOA carry out its policing oversight mandate in Kenya.</p></div>
      <div className="ipoa-project-facts"><Image src={IpoaLogo} alt="IPOA" sizes="150px" /><dl><div><dt>Client</dt><dd>Independent Policing Oversight Authority, Kenya</dd></div><div><dt>Contracting agency</dt><dd>US State Department, Bureau of International Narcotics and Law Enforcement Affairs (INL)</dd></div></dl></div>
    </section>

    <section className="ipoa-proof home-container" aria-label="System views and reported outcome"><IpoaEvidence /><div className="ipoa-outcome"><p>Average case processing time</p><div className="ipoa-time-before">From <strong>3 months</strong></div><ArrowDown size={26} aria-hidden="true" /><div className="ipoa-time-after"><span>to</span><strong>21 days</strong></div><p>A shorter case lifecycle, supported by connected processes and real-time visibility.</p></div></section>

    <nav className="ipoa-jumps home-container" aria-label="In this case study">{sections.map(([id,label]) => <a key={id} href={`#ipoa-${id}`}>{label}<ArrowDown size={17} aria-hidden="true" /></a>)}</nav>

    <section className="ipoa-challenge ipoa-section home-container" id="ipoa-challenge" tabIndex={-1} aria-labelledby="ipoa-challenge-title"><div className="ipoa-story-grid"><div><p className="ipoa-section-label">The challenge</p><h2 id="ipoa-challenge-title">An important mandate.<br />A fragmented process.</h2><figure className="ipoa-people-scene ipoa-records-scene"><Image src="/Images/case-studies/ipoa/records-review.svg" alt="A woman reviewing case records with a magnifying glass" width={591} height={660} sizes="(max-width: 600px) 80vw, (max-width: 900px) 330px, 26vw" /><figcaption>Reviewing complaints and supporting records.</figcaption></figure></div><div className="ipoa-prose"><p>IPOA receives, processes and investigates complaints about police misconduct. Its work supports transparency, justice and public confidence in Kenya’s police service.</p><p>A manual case management system made that work harder. Documents moved between departments, reporting was cumbersome and communication channels were inefficient.</p><ul><li>Limited transparency in tracking case progress</li><li>Frequent document misplacement across departments</li><li>Slow reporting and inefficient communication</li></ul></div></div></section>

    <section className="ipoa-approach ipoa-section" id="ipoa-approach" tabIndex={-1} aria-labelledby="ipoa-approach-title"><div className="home-container ipoa-story-grid"><div><p className="ipoa-section-label">Our approach</p><h2 id="ipoa-approach-title">Understand the work<br />before changing it.</h2><figure className="ipoa-people-scene ipoa-discussion-scene"><Image src="/Images/case-studies/ipoa/stakeholder-discussion.svg" alt="Two colleagues discussing their work across a table with a laptop" width={834} height={634} sizes="(max-width: 600px) 90vw, (max-width: 900px) 430px, 35vw" /><figcaption>Understanding the work through stakeholder conversations.</figcaption></figure></div><div className="ipoa-prose"><p>IGC began with in-depth interviews and workshops with IPOA stakeholders. These sessions explored existing processes, pain points and the outcomes people needed from the new system.</p><p>The team examined the root causes of prolonged case lifecycles and assessed alternative solutions against IPOA’s specific requirements.</p><details className="ipoa-constraints"><summary>Delivery constraints<Plus size={19} aria-hidden="true" /></summary><p>The project also encountered organizational and adoption challenges:</p><ul>{constraints.map(item => <li key={item}>{item}</li>)}</ul></details></div></div></section>

    <section className="ipoa-delivery ipoa-section home-container" id="ipoa-delivery" tabIndex={-1} aria-labelledby="ipoa-delivery-title"><div className="ipoa-story-grid"><div><p className="ipoa-section-label">What we delivered</p><h2 id="ipoa-delivery-title">A connected platform.<br />The foundations to run it.</h2></div><p className="ipoa-section-description">Case management, document access, business intelligence and supporting infrastructure brought together around IPOA’s operations.</p></div><IpoaSystemMap /><div className="ipoa-delivery-list">{delivered.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div><div className="ipoa-service-scope"><h3>Project scope</h3><ul>{services.map(service => <li key={service}>{service}</li>)}</ul></div></section>

    <section className="ipoa-results ipoa-section" id="ipoa-results" tabIndex={-1} aria-labelledby="ipoa-results-title"><div className="home-container"><div className="ipoa-story-grid"><div><p className="ipoa-section-label">Results</p><h2 id="ipoa-results-title">Better visibility.<br />More dependable casework.</h2></div><p className="ipoa-section-description">Alongside the reduction in average processing time from three months to 21 days, the case study records improvements in document management, decision-making, security and staff readiness.</p></div><div className="ipoa-results-grid">{outcomes.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div></section>

    <section className="ipoa-resources ipoa-section home-container" aria-labelledby="ipoa-resources-title"><div><p className="ipoa-section-label">Explore further</p><h2 id="ipoa-resources-title">Bring a clearer view<br />to your casework.</h2><div className="ipoa-resource-links"><Link href="/solutions/casemanagementsolution" className="home-text-link">Explore the case management solution<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="/whitepapers/white-paper-ipoa.pdf" download className="home-text-link">Download the case management white paper (PDF)<Download size={18} aria-hidden="true" /></a></div></div><div className="ipoa-contact"><h3>Talk to us about your organization.</h3><Link href="/#contact" className="home-button">Discuss your project<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</a><p>Shadrack Kioko</p><a href="mailto:skioko@infogainconsulting.com">skioko@infogainconsulting.com</a><a href="tel:+254727140583">+254-727-140-583</a></div></section>

    <nav className="ipoa-next" aria-label="More case studies"><div className="home-container"><Link href="/casestudies" className="home-text-link">All case studies<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/casestudies/kentrade" className="ipoa-next-study"><span>Next case study</span><strong>KenTrade</strong><ArrowUpRight size={25} aria-hidden="true" /></Link></div></nav>
  </main>;
}
