import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import BidPreview from "./BidPreview";
import { bidModules, bidFAQs, bidSectors } from "./bidContent";
import "../../home.css";
import "./bid-contract.css";

const title = "Bid and contract management | Info Gain Consulting";
const description = "Connect bid requests, preparation, evaluation and contract management with IGC’s Bid and Contract Management Solution.";
const canonical = `${WEBSITE_HOST_URL}/solutions/bidandcontractsolution`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/bcms-dashboard.png` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/Images/bcms-dashboard.png`] },
};
const beforeAward = [
  ["Prepare the right bid", "Create tailored proposals with customizable templates. Bring requirements, supporting documents and approvals into the same process."],
  ["Compare with clarity", "Use dashboards, reports and evaluation criteria to compare submissions and support informed award decisions."],
  ["Keep the process moving", "Connect bid requests, preparation, publishing and evaluation through automated workflows."],
  ["Keep controls in place", "Use role-based permissions, document versioning and audit trails to support procurement governance."],
];
const afterAward = [
  ["Carry the bid into the contract", "Convert awarded bids into contracts and connect with existing finance, ERP and document management systems."],
  ["Follow the full contract lifecycle", "Track milestones, renewals and performance, with contract documents held in a searchable repository."],
  ["Know your suppliers", "Keep vendor qualifications, performance ratings, documents and communication history together."],
  ["Stay connected to the work", "Access procurement information across desktop and mobile, wherever your team is working."],
];
const stages = [
  ["Request & prepare", "Set requirements, prepare bid documents and manage approvals."],
  ["Publish & evaluate", "Share opportunities, handle clarifications and assess submissions."],
  ["Award & contract", "Carry awarded bid information into the contract."],
  ["Monitor & manage", "Follow deliverables, performance, amendments and renewals."],
];
export default function BidAndContractSolution() {
  return <main className="igc-home bid-page" id="main-content">
    <section className="bid-hero home-container" aria-labelledby="bid-title">
      <nav className="bid-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">Bid & contract management</span></nav>
      <div className="bid-opening"><div className="bid-hero-copy"><p className="bid-product-name">Bid and Contract Management Solution</p><h1 id="bid-title">Better bids.<br />Stronger contracts.</h1><p className="bid-lead">Connect the work before and after award. Prepare bids, evaluate submissions and manage contracts in one procurement system.</p><div className="bid-actions"><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#procurement" className="home-text-link">Explore the process<ArrowDown size={18} aria-hidden="true" /></a></div></div><BidPreview /></div>
    </section>
    <section className="bid-process" id="procurement" aria-labelledby="procurement-title" tabIndex={-1}><div className="home-container"><div className="bid-section-heading"><h2 id="procurement-title">One process.<br />Connected from the start.</h2><p>Keep requirements, decisions and contract obligations connected as work moves between your teams.</p></div><ol className="bid-stages">{stages.map(([heading, body], index) => <li key={heading}><span className="bid-stage-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p>{body}</p></li>)}</ol></div></section>
    <section className="bid-capabilities home-container" aria-labelledby="bid-capabilities-title"><div className="bid-section-heading"><h2 id="bid-capabilities-title">Clarity on both<br />sides of the award.</h2><p>Practical tools for the people preparing bids, making decisions and managing supplier relationships.</p></div><div className="bid-award-columns">{[["Before award", beforeAward], ["After award", afterAward]].map(([label, items]) => <div className="bid-award-group" key={label}><h3>{label}</h3>{items.map(([heading, body]) => <article key={heading}><h4>{heading}</h4><p>{body}</p></article>)}</div>)}</div></section>
    <section className="bid-module-section" aria-labelledby="bid-modules-title"><div className="home-container bid-split"><div className="bid-section-intro"><h2 id="bid-modules-title">The modules<br />behind the process.</h2><p>Explore the tools for each stage, alongside vendor management that supports the whole procurement lifecycle.</p><a href="#bid-faqs" className="home-text-link">Questions about the solution<ArrowDown size={18} aria-hidden="true" /></a></div><div className="bid-module-list">{bidModules.map(module => <details key={module.id}><summary>{module.title.replace(/ Module$/, "")}<Plus size={20} aria-hidden="true" /></summary><div className="bid-module-body" dangerouslySetInnerHTML={{ __html: module.content }} /></details>)}</div></div></section>
    <section className="bid-sectors home-container bid-split" aria-labelledby="bid-sectors-title"><div className="bid-section-intro"><h2 id="bid-sectors-title">Procurement in<br />your sector.</h2><p>From public institutions to private organizations, explore how the solution supports your procurement work.</p></div><div className="bid-sector-list">{bidSectors.map(sector => <details key={sector.title}><summary>{sector.title}<Plus size={20} aria-hidden="true" /></summary><ul>{sector.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul></details>)}</div></section>
    <aside className="bid-marketplace home-container" aria-label="Microsoft Marketplace listing"><div><h2>Find us on Microsoft Marketplace.</h2><p>Explore the IGC Bid and Contract Management Solution listing.</p></div><a href="https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.bidandcontractmanagementsolution" className="home-text-link">View the listing<ArrowUpRight size={18} aria-hidden="true" /></a></aside>
    <section className="bid-faq home-container bid-split" id="bid-faqs" aria-labelledby="bid-faq-title" tabIndex={-1}><h2 id="bid-faq-title">Before we<br />get started.</h2><div className="bid-faq-list">{bidFAQs.map(item => <details key={item.question}><summary>{item.question}<Plus size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
    <section className="bid-contact" aria-labelledby="bid-contact-title"><div className="home-container"><div><h2 id="bid-contact-title">Let’s connect your<br />procurement process.</h2><p>Tell us how you manage bids and contracts today. We’ll explore your requirements and show you how the solution works.</p></div><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
