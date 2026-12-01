import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import GrantJourney from "./GrantJourney";
import { grantModules, grantSectors, grantFAQs } from "./grantContent";
import "../../home.css";
import "./grants.css";

const title = "Sub-delegation and grants | Info Gain Consulting";
const description = "Manage partners, calls for proposals, evaluation, awards and implementation with IGC’s Sub-Delegation and Grants Solution.";
const canonical = `${WEBSITE_HOST_URL}/solutions/subdelegationandgrantssolution`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/sdgs.png` }] },
  twitter: { card: "summary", title, description, images: [`${WEBSITE_HOST_URL}/Images/sdgs.png`] },
};
const capabilityGroups = [
  { title: "Build the partnership", description: "Keep the people and the conversation connected.", items: [
    ["Partner management", "Register and vet partners through a secure portal. Keep qualifications, performance history and supporting documents in one place."],
    ["Communication portal", "Share documents, exchange secure messages and keep partners, reviewers and team members informed through notifications."],
  ] },
  { title: "Manage the award", description: "Carry the detail from proposal to agreement.", items: [
    ["Proposal management", "Create and publish calls for proposals with configurable templates, automated notifications and structured responses."],
    ["Evaluation framework", "Set criteria, assign reviewers and consolidate scores, with review trails that document the assessment."],
    ["Contract management", "Generate agreements, track milestones and manage amendments and documents through to closure."],
  ] },
  { title: "Follow the delivery", description: "Keep progress and accountability in view.", items: [
    ["Performance monitoring", "Track deliverables, milestones and outcomes against project targets with dashboards and progress reports."],
    ["Compliance management", "Configure checks, validation and documentation around donor requirements, regulations and organizational policies."],
    ["Reporting & analytics", "Report on program performance, financial information and outcomes to inform decisions and keep stakeholders updated."],
  ] },
];
export default function SubDelegationAndGrantsSolution() {
  return <main className="igc-home grant-page" id="main-content">
    <section className="grant-hero home-container" aria-labelledby="grant-title"><nav className="grant-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">Sub-delegation & grants</span></nav><div className="grant-opening"><div className="grant-hero-copy"><p className="grant-product-name">Sub-Delegation and Grants Solution</p><h1 id="grant-title">Partners connected.<br />Grants in view.</h1><p className="grant-lead">Connect your partners, proposals and program delivery. Manage sub-awards and grants from initial engagement through evaluation, reporting and closeout.</p><div className="grant-actions"><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#grant-capabilities" className="home-text-link">Explore the capabilities<ArrowDown size={18} aria-hidden="true" /></a></div></div><GrantJourney stages={grantModules.map(({id,title}) => ({id,title}))} /></div></section>
    <section className="grant-capabilities" id="grant-capabilities" aria-labelledby="grant-capabilities-title" tabIndex={-1}><div className="home-container"><div className="grant-section-heading"><h2 id="grant-capabilities-title">The people. The funding.<br />The work that follows.</h2><p>Keep the full picture of each grant, with practical tools for every team involved in its delivery.</p></div><div className="grant-capability-groups">{capabilityGroups.map(group => <article className="grant-capability-group" key={group.title}><h3>{group.title}</h3><p>{group.description}</p><dl>{group.items.map(([name, body]) => <div key={name}><dt>{name}</dt><dd>{body}</dd></div>)}</dl></article>)}</div></div></section>
    <section className="grant-modules home-container grant-split" aria-labelledby="grant-modules-title"><div className="grant-section-intro"><h2 id="grant-modules-title">A connected path<br />through every grant.</h2><p>Explore the six modules, from engaging qualified partners to final reporting and lessons learned.</p><p>Configure workflows, approval processes, evaluation criteria and reporting formats around your organization.</p></div><div className="grant-module-list">{grantModules.map((module,index) => <details key={module.id}><summary id={`grant-module-${module.id}`}><span className="grant-module-number" aria-hidden="true">0{index + 1}</span><span>{module.title.replace(/ Module$/, "")}</span><Plus size={20} aria-hidden="true" /></summary><div className="grant-module-body" dangerouslySetInnerHTML={{__html:module.content}} /></details>)}</div></section>
    <section className="grant-oversight" aria-labelledby="grant-oversight-title"><div className="home-container"><h2 id="grant-oversight-title">Shared work.<br />Clear responsibilities.</h2><div className="grant-oversight-columns"><article><h3>For partners</h3><p>A secure place to register, submit documents, respond to funding opportunities and communicate with your team.</p></article><article><h3>For program teams</h3><p>A connected view of proposal reviews, agreements, project milestones and financial reporting, with audit trails and role-based access.</p></article></div></div></section>
    <section className="grant-sectors home-container grant-split" aria-labelledby="grant-sectors-title"><div className="grant-section-intro"><h2 id="grant-sectors-title">Your programs.<br />Your requirements.</h2><p>Support the grant and partnership work of development agencies, public organizations, non-profits and educational institutions.</p></div><div className="grant-sector-list">{grantSectors.map(sector => <details key={sector.title}><summary>{sector.title}<Plus size={20} aria-hidden="true" /></summary><ul>{sector.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul></details>)}</div></section>
    <aside className="grant-marketplace home-container" aria-label="Microsoft Marketplace listing"><div><h2>Find us on Microsoft Marketplace.</h2><p>Explore the IGC Sub-Delegation and Grants Solution listing.</p></div><a href="https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.subdelegationandgrants" className="home-text-link">View the listing<ArrowUpRight size={18} aria-hidden="true" /></a></aside>
    <section className="grant-faq home-container grant-split" aria-labelledby="grant-faq-title"><h2 id="grant-faq-title">Before we<br />get started.</h2><div className="grant-faq-list">{grantFAQs.map(item => <details key={item.question}><summary>{item.question}<Plus size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
    <section className="grant-contact" aria-labelledby="grant-contact-title"><div className="home-container"><div><h2 id="grant-contact-title">Let’s work through<br />your grants process.</h2><p>Tell us about your partners, programs and reporting needs. We’ll explore your requirements and show you how the solution works.</p></div><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
