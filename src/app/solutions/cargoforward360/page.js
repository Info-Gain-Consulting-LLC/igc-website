import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import SolutionClients from "@/app/components/SolutionClients";
import { cargoClientOrganizations } from "@/app/data/clientOrganizations";
import { cargoModules, cargoAudiences, cargoFAQs, cargoChallenges, cargoFeatures, cargoBenefits } from "./cargoContent";
import "../../home.css";
import "./cargo.css";

const title = "CargoForward360 | Clearing and forwarding | Info Gain Consulting";
const description = "Connect consignment tracking, cargo documentation, shipping-line coordination and billing with IGC’s CargoForward360 solution.";
const canonical = `${WEBSITE_HOST_URL}/solutions/cargoforward360`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/clearingandforwarding.jpg` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/Images/clearingandforwarding.jpg`] },
};
const stages = [
  ["Open the file", "Record client and cargo details, generate a file number and track the required documents."],
  ["Coordinate shipping", "Manage delivery orders, shipping-line documentation, arrival notices and status updates."],
  ["Follow clearance", "Prepare customs documents and monitor the progress of clearance and approvals."],
  ["Track delivery", "Follow the consignment through delivery scheduling, with updates available to your team and clients."],
];
export default function CargoForwardSolution() {
  return <main className="igc-home cargo-page" id="main-content">
    <section className="cargo-hero home-container" aria-labelledby="cargo-title"><nav className="cargo-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">CargoForward360</span></nav><div className="cargo-opening"><div className="cargo-hero-copy"><p className="cargo-product-name">CargoForward360 for clearing and forwarding</p><h1 id="cargo-title">Cargo moving.<br />Details connected.</h1><p className="cargo-lead">Bring consignment tracking, customs documents, shipping-line coordination and billing into one system for your clearing and forwarding team.</p><div className="cargo-actions"><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#cargo-capabilities" className="home-text-link">Explore the capabilities<ArrowDown size={18} aria-hidden="true" /></a></div></div><figure className="cargo-visual"><div className="cargo-photo"><Image src="/Images/clearingandforwarding.jpg" alt="Cargo operations team handling packages in a warehouse" width={1500} height={1000} priority sizes="(max-width: 900px) 100vw, 50vw" /></div><figcaption><span>CargoForward360</span><p>From the first file<br />to the final delivery.</p></figcaption></figure></div></section>
    <SolutionClients id="cargo-clients-title" title="Logistics organizations we work with." organizations={cargoClientOrganizations} />
    <section className="cargo-journey" aria-labelledby="cargo-journey-title"><div className="home-container"><div className="cargo-section-heading"><h2 id="cargo-journey-title">Keep the shipment<br />and the work in view.</h2><p>A connected process for the teams managing files, shipping, documentation and delivery.</p></div><ol className="cargo-stages">{stages.map(([heading,body],index) => <li key={heading}><span className="cargo-stage-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p>{body}</p></li>)}</ol></div></section>
    <section className="cargo-capabilities home-container" id="cargo-capabilities" aria-labelledby="cargo-capabilities-title" tabIndex={-1}><div className="cargo-section-heading"><h2 id="cargo-capabilities-title">Less fragmented work.<br />Clearer cargo operations.</h2><p>Connect the operational details that can otherwise slow a consignment down.</p></div><div className="cargo-response-headings" aria-hidden="true"><span>The challenge</span><span>How CargoForward360 helps</span></div><div className="cargo-responses">{cargoFeatures.map((feature,index) => <article key={feature.title}><h3>{cargoChallenges[index].title}</h3><div><h4>{feature.title}</h4><p>{feature.description}</p></div></article>)}</div></section>
    <section className="cargo-module-section" aria-labelledby="cargo-modules-title"><div className="home-container cargo-split"><div className="cargo-section-intro"><h2 id="cargo-modules-title">The modules<br />behind each move.</h2><p>Explore the tools for file management, shipping-line coordination, documentation, cargo tracking, client communication and billing.</p></div><div className="cargo-module-list">{cargoModules.map(module => <details key={module.id}><summary>{module.title.replace(/ Module$/, "")}<Plus size={20} aria-hidden="true" /></summary><div className="cargo-module-body" dangerouslySetInnerHTML={{__html:module.content}} /></details>)}</div></div></section>
    <section className="cargo-benefits home-container cargo-split" aria-labelledby="cargo-benefits-title"><div><h2 id="cargo-benefits-title">More clarity<br />in the everyday.</h2><p>Bring operational work, client communication and financial records together.</p></div><ul>{cargoBenefits.map(benefit => <li key={benefit.title}>{benefit.title}</li>)}</ul></section>
    <section className="cargo-audience-section" aria-labelledby="cargo-audiences-title"><div className="home-container cargo-split"><div className="cargo-section-intro"><h2 id="cargo-audiences-title">For the teams<br />moving cargo.</h2><p>Support clearing and forwarding companies, shipping lines, and importers and exporters.</p></div><div className="cargo-audience-list">{cargoAudiences.map(audience => <details key={audience.title}><summary>{audience.title}<Plus size={20} aria-hidden="true" /></summary><ul>{audience.benefits.map(benefit => <li key={benefit}>{benefit}</li>)}</ul></details>)}</div></div></section>
    <aside className="cargo-marketplace home-container" aria-label="Microsoft Marketplace listing"><div><h2>Find us on Microsoft Marketplace.</h2><p>Explore the IGC CargoForward360 solution listing.</p></div><a href="https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.clearingandforwardingsolution" className="home-text-link">View the listing<ArrowUpRight size={18} aria-hidden="true" /></a></aside>
    <section className="cargo-faq home-container cargo-split" aria-labelledby="cargo-faq-title"><h2 id="cargo-faq-title">Before we<br />get started.</h2><div className="cargo-faq-list">{cargoFAQs.map(item => <details key={item.question}><summary>{item.question}<Plus size={20} aria-hidden="true" /></summary><p>{item.answer}</p></details>)}</div></section>
    <section className="cargo-contact" aria-labelledby="cargo-contact-title"><div className="home-container"><div><h2 id="cargo-contact-title">Let’s connect your<br />cargo operations.</h2><p>Tell us about your consignments, documentation and team. We’ll explore your requirements and show you how CargoForward360 works.</p></div><Link href="/#contact" className="home-button">Request a demo<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
