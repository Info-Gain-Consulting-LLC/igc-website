import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import SolutionClients from "@/app/components/SolutionClients";
import { legalClientOrganizations } from "@/app/data/clientOrganizations";
import { lawModules, lawAudiences, lawFAQs } from "./lawContent";
import "../../home.css";
import "./lawpro.css";

const title = "LawPro360 | Legal practice management | Info Gain Consulting";
const description = "Connect legal matters, court schedules, client communication and billing with LawPro360, IGC’s legal practice management solution.";
const canonical = `${WEBSITE_HOST_URL}/solutions/lawpro360`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/legalmanagement.jpg` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/Images/legalmanagement.jpg`] },
};
const capabilities = [
  ["Keep each matter together", "Hold case histories, documents and updates in a central repository, with workflows tailored to each legal service."],
  ["Make responsibilities clear", "Assign roles, track deadlines and configure the process around your firm’s specific requirements."],
  ["Keep clients informed", "Give clients a portal to submit requests, track case status and communicate with your legal team, alongside email, SMS and notifications."],
  ["Connect the work to the billing", "Generate invoices from case activities, track payments and maintain the financial records behind your legal services."],
  ["Protect confidential information", "Manage sensitive case and client information with encryption, role-based access controls and secure storage."],
  ["See how the practice is working", "Report on case progress, billing efficiency and client engagement, with access across web and mobile platforms."],
];
export default function LegalManagementSolution() {
  return <main className="igc-home law-page" id="main-content">
    <section className="law-hero home-container" aria-labelledby="law-title"><nav className="law-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">LawPro360</span></nav><div className="law-opening"><div className="law-hero-copy"><p className="law-product-name">LawPro360 legal practice management</p><h1 id="law-title">More clarity.<br />In every matter.</h1><p className="law-lead">Bring legal matters, court dates, client communication and billing into one system, with workflows for conveyancing, litigation, company registration and succession.</p><div className="law-actions"><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#law-modules" className="home-text-link">Explore the modules<ArrowDown size={18} aria-hidden="true" /></a><a href="https://legal.igc.co.ke/" target="_blank" rel="noopener noreferrer" className="home-text-link" aria-label="Visit LawPro360 site (opens in a new tab)">Visit LawPro360 site<ArrowUpRight size={18} aria-hidden="true" /></a></div></div><figure className="law-visual"><div className="law-photo"><Image src="/Images/legalmanagement.jpg" alt="Legal professionals reviewing documents together" width={6016} height={4016} priority sizes="(max-width: 900px) 100vw, 50vw" /></div><figcaption><span>LawPro360</span><p>Your matters, clients<br />and practice. Connected.</p></figcaption></figure></div></section>
    <SolutionClients id="law-clients-title" title="Legal practices we work with." organizations={legalClientOrganizations} />
    <section className="law-modules" id="law-modules" aria-labelledby="law-modules-title" tabIndex={-1}><div className="home-container law-split"><div className="law-section-intro"><h2 id="law-modules-title">The right workflow.<br />For the matter at hand.</h2><p>Specialized tools for your legal services, with general file management and billing to support the wider practice.</p><p>Open a module to explore the documents, tasks and responsibilities it brings together.</p></div><div className="law-module-list">{lawModules.map(module => <details key={module.id}><summary>{module.title.replace(/ Module$/, "")}<Plus size={20} aria-hidden="true" /></summary><div className="law-module-body" dangerouslySetInnerHTML={{__html:module.content}} /></details>)}</div></div></section>
    <section className="law-capabilities home-container" aria-labelledby="law-capabilities-title"><div className="law-section-heading"><h2 id="law-capabilities-title">The detail of the case.<br />The rhythm of the practice.</h2><p>Keep the day-to-day work connected, from the case file and client conversation to the invoice and report.</p></div><div className="law-capability-grid">{capabilities.map(([heading,body]) => <article key={heading}><h3>{heading}</h3><p>{body}</p></article>)}</div></section>
    <section className="law-litigation" aria-labelledby="law-litigation-title"><div className="home-container"><div><h2 id="law-litigation-title">Court dates.<br />Case updates.<br />A clearer record.</h2></div><div className="law-litigation-copy"><h3>Court Attendance Memo</h3><p>Within the litigation module, track court dates, prepare attendance memos and record proceedings. Keep scheduling and case updates organized and accessible to your team.</p><ul><li>Court calendars and attendance scheduling</li><li>Evidence and document management</li><li>An audit trail of case activities</li></ul></div></div></section>
    <section className="law-audiences home-container law-split" aria-labelledby="law-audiences-title"><div className="law-section-intro"><h2 id="law-audiences-title">Built around<br />your legal team.</h2><p>Support the needs of law firms, corporate legal departments and individual practitioners.</p></div><div className="law-audience-list">{lawAudiences.map(audience => <details key={audience.title}><summary>{audience.title}<Plus size={20} aria-hidden="true" /></summary><ul>{audience.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul></details>)}</div></section>
    <aside className="law-marketplace home-container" aria-label="Microsoft Marketplace listing"><div><h2>Find us on Microsoft Marketplace.</h2><p>Explore the IGC LawPro360 solution listing.</p></div><a href="https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.legalmanagementsolution" className="home-text-link">View the listing<ArrowUpRight size={18} aria-hidden="true" /></a></aside>
    <section className="law-faq home-container law-split" aria-labelledby="law-faq-title"><h2 id="law-faq-title">Before we<br />get started.</h2><div className="law-faq-list">{lawFAQs.map(item => <details key={item.question}><summary>{item.question}<Plus size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
    <section className="law-contact" aria-labelledby="law-contact-title"><div className="home-container"><div><h2 id="law-contact-title">Let’s work through<br />your practice.</h2><p>Tell us about your legal services, team and workflows. We’ll explore your requirements and show you how LawPro360 works.</p></div><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
