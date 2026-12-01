import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import CaseScreens from "./CaseScreens";
import { caseModules, caseFAQs } from "./caseContent";
import "../../home.css";
import "./case-management.css";

const title = "Case management | Info Gain Consulting";
const description = "Capture complaints, coordinate investigations and follow every case through to resolution with IGC’s Case Management Solution.";
const canonical = `${WEBSITE_HOST_URL}/solutions/casemanagementsolution`;
export const metadata = {
  title, description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/cms-dash.png` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/Images/cms-dash.png`] },
};
const capabilities = [
  ["Capture cases from every channel", "Bring together submissions from web forms, email, letters, phone calls and other sources. Import cases from existing systems."],
  ["Shape workflows around your team", "Define the steps, roles, responsibilities and deadlines for each case type. Route cases automatically or assign them manually."],
  ["Keep the whole case together", "Find case history, documents and status in a central repository. Search, filter and sort the information your team needs."],
  ["Work together on resolution", "Share notes, documents and feedback across teams, and communicate with complainants and external stakeholders."],
  ["Keep people informed", "Connect communication tools and send notifications and reminders as cases progress."],
  ["See progress and performance", "Use reports and dashboards to monitor case volumes, resolution times and the work moving through each team."],
  ["Route work to the right people", "Apply predefined rules to send cases to the appropriate department or officer, with reassignment when responsibilities change."],
  ["Protect sensitive information", "Use encryption and role-based access controls to manage who can view and work with case data."],
];
const stages = [
  ["Receive & acknowledge", "Capture the complaint, generate a reference number and notify the complainant by email or SMS."],
  ["Triage & assign", "Prioritize by severity and business rules, then assign the case to an officer or route it to investigations."],
  ["Investigate & collaborate", "Coordinate tasks, gather statements and documents, and keep the complainant informed of progress."],
  ["Review & resolve", "Review recommendations, refer cases to the relevant team and track the next action through the workflow."],
];
export default function CaseManagementSolution() {
  return <main className="igc-home case-page" id="main-content">
    <section className="case-hero home-container" aria-labelledby="case-title">
      <nav className="case-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">Case management</span></nav>
      <div className="case-opening">
        <div className="case-hero-copy"><p className="case-product-name">Case Management Solution</p><h1 id="case-title">Every case.<br />A clear way forward.</h1><p className="case-lead">From the first complaint to the final resolution, bring your people, documents and decisions into one connected system.</p><div className="case-actions"><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#capabilities" className="home-text-link">Explore the capabilities<ArrowDown size={18} aria-hidden="true" /></a></div></div>
        <CaseScreens />
      </div>
      <div className="case-audiences"><p>Built for work that calls for accountability.</p><ul><li>Government & oversight</li><li>Whistleblowing</li><li>Customer service</li></ul></div>
    </section>
    <section className="case-capabilities" id="capabilities" aria-labelledby="capabilities-title" tabIndex={-1}><div className="home-container">
      <div className="case-section-heading"><h2 id="capabilities-title">Less fragmentation.<br />More clarity.</h2><p>One place to capture the details, coordinate the work and understand what needs to happen next.</p></div>
      <div className="case-capability-grid">{capabilities.map(([heading, body]) => <article key={heading}><h3>{heading}</h3><p>{body}</p></article>)}</div>
    </div></section>
    <section className="case-evidence home-container" aria-labelledby="evidence-title">
      <div className="case-evidence-client"><Image src="/Images/clients/ipoa_logo.png" alt="Independent Policing Oversight Authority" width={180} height={100} /><p>Independent Policing<br />Oversight Authority</p><span>Implementation in practice</span></div>
      <div className="case-evidence-copy"><h2 id="evidence-title">A connected view.<br />From complaint to case.</h2><p>For IPOA, IGC integrated records management, complaints handling, investigations and legal processes into a digital platform.</p><p>A business intelligence dashboard gives teams a real-time view of case progress and performance.</p><Link href="/casestudies/ipoa" className="home-text-link">Read the IPOA case study<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    </section>
    <section className="case-workflow" aria-labelledby="workflow-title"><div className="home-container"><div className="case-section-heading"><h2 id="workflow-title">A clear path<br />through the case.</h2><p>Configure the workflow around your responsibilities, from intake and assignment to review and resolution.</p></div><ol className="case-stages">{stages.map(([heading, body], index) => <li key={heading}><span className="case-stage-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p>{body}</p></li>)}</ol></div></section>
    <section className="case-modules home-container" aria-labelledby="modules-title"><div className="case-module-intro"><h2 id="modules-title">The detail behind<br />the work.</h2><p>Explore the modules for complaints, investigations, legal work and the services that support them.</p><Link href="/solutions/lawpro360" className="home-text-link">Explore LawPro360<ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className="case-module-list">{caseModules.map(module => <details key={module.id}><summary>{module.title.replace(/ Module$/, "")}<Plus size={20} aria-hidden="true" /></summary><div className="case-module-body" dangerouslySetInnerHTML={{ __html: module.content }} /></details>)}</div></section>
    <aside className="case-marketplace home-container" aria-label="Microsoft Marketplace listing"><div><h2>Find us on Microsoft Marketplace.</h2><p>Explore the IGC Case Management Solution listing.</p></div><a href="https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.case_management_gov" className="home-text-link">View the listing<ArrowUpRight size={18} aria-hidden="true" /></a></aside>
    <section className="case-faq home-container" aria-labelledby="faq-title"><h2 id="faq-title">A few things<br />you might ask.</h2><div className="case-faq-list">{caseFAQs.map(item => <details key={item.question}><summary>{item.question}<Plus size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
    <section className="case-contact" aria-labelledby="case-contact-title"><div className="home-container"><div><h2 id="case-contact-title">Let’s work through<br />your case management.</h2><p>Tell us how your team works today. We’ll explore how the solution could support your processes and show you the system.</p></div><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
