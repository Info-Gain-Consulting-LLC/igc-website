import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import ServicePreview from "./ServicePreview";
import { serviceCapabilities, serviceBenefits, serviceFAQs } from "./serviceContent";
import "../../home.css";
import "./service-request.css";

const title = "Service request management | Info Gain Consulting";
const description = "Give employees one place to request services, follow approvals and track progress with IGC’s Service Request Management Solution.";
const canonical = `${WEBSITE_HOST_URL}/solutions/servicerequestsolution`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/srms-list.png` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/Images/srms-list.png`] },
};
const stages = [
  ["Submit the request", "Employees select a service by department and provide the details and supporting documents."],
  ["Follow the approvals", "The request moves through your internal approval workflow, starting with the head of division."],
  ["Assign the work", "A supervisor and the responsible officer take on the approved request for action."],
  ["Fulfil & track", "The officer fulfils the request, while the requester can follow its status throughout the process."],
];
export default function ServiceRequestManagementSolution() {
  return <main className="igc-home service-page" id="main-content">
    <section className="service-hero home-container" aria-labelledby="service-title"><nav className="service-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">Service requests</span></nav><div className="service-opening"><div className="service-hero-copy"><p className="service-product-name">Service Request Management Solution</p><h1 id="service-title">Requests in.<br />Work moving.</h1><p className="service-lead">Give employees one place to request travel allowances, equipment and IT support. Connect each request to the right approvals and the people who can act on it.</p><div className="service-actions"><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#service-process" className="home-text-link">See how it works<ArrowDown size={18} aria-hidden="true" /></a></div></div><ServicePreview /></div><div className="service-examples"><p>Everyday services, brought together.</p><ul><li>Travel allowances</li><li>Equipment procurement</li><li>IT support</li></ul></div></section>
    <section className="service-process" id="service-process" aria-labelledby="service-process-title" tabIndex={-1}><div className="home-container"><div className="service-section-heading"><h2 id="service-process-title">A clear handoff.<br />At every step.</h2><p>Shape the stages, roles and approval steps around your organization’s internal processes.</p></div><ol className="service-stages">{stages.map(([heading, body], index) => <li key={heading}><span className="service-stage-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p>{body}</p></li>)}</ol></div></section>
    <section className="service-benefits home-container" aria-labelledby="service-benefits-title"><div className="service-section-heading"><h2 id="service-benefits-title">Less chasing.<br />More clarity.</h2><p>Make the process easier to follow for the person asking and the team responsible for delivering.</p></div><div className="service-benefit-grid">{serviceBenefits.map(benefit => <article key={benefit.title}><h3>{benefit.title}</h3><p>{benefit.description}</p></article>)}</div></section>
    <section className="service-capabilities" aria-labelledby="service-capabilities-title"><div className="home-container service-split"><div className="service-section-intro"><h2 id="service-capabilities-title">The tools behind<br />the service.</h2><p>Connect service apps, automated workflows, self-service information and reporting.</p><p>Built with Power Apps, Power Automate and SharePoint to support the way your teams work.</p></div><div className="service-capability-list">{serviceCapabilities.map(item => <details key={item.id}><summary>{item.title.trim()}<Plus size={20} aria-hidden="true" /></summary><div className="service-capability-body" dangerouslySetInnerHTML={{__html:item.content}} /></details>)}</div></div></section>
    <section className="service-perspectives home-container" aria-labelledby="service-perspectives-title"><h2 id="service-perspectives-title">One request.<br />Both sides in view.</h2><div className="service-perspective-columns"><article><h3>For the requester</h3><p>Choose a service, provide the details and see where the request stands. Requests can be cancelled at predefined stages in the workflow.</p></article><article><h3>For the service team</h3><p>Route work to the appropriate people, automate notifications and retain an audit trail of approvals and actions taken.</p></article></div></section>
    <aside className="service-marketplace home-container" aria-label="Microsoft Marketplace listing"><div><h2>Find us on Microsoft Marketplace.</h2><p>Explore the IGC Service Request Management Solution listing.</p></div><a href="https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.service_hub_solution" className="home-text-link">View the listing<ArrowUpRight size={18} aria-hidden="true" /></a></aside>
    <section className="service-faq home-container service-split" aria-labelledby="service-faq-title"><h2 id="service-faq-title">Before we<br />get started.</h2><div className="service-faq-list">{serviceFAQs.map(item => <details key={item.question}><summary>{item.question}<Plus size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
    <section className="service-contact" aria-labelledby="service-contact-title"><div className="home-container"><div><h2 id="service-contact-title">Let’s make everyday<br />requests work better.</h2><p>Tell us about your services, approval steps and teams. We’ll explore your requirements and show you how the solution works.</p></div><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
