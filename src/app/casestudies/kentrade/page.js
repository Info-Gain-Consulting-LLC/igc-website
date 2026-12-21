import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import KenTradeLogo from "../../../../public/Images/clients/kentrade_logo.png";
import { challenges, approach, outputs, recommendations, constraints } from "./kentradeContent";
import "../../home.css";
import "./kentrade.css";

const title = "KenTrade case study | Info Gain Consulting";
const description = "Explore IGC’s situational and gap analysis, integration work and recommendations for KenTrade’s National Electronic Single Window system.";
const canonical = `${WEBSITE_HOST_URL}/casestudies/kentrade`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/kentrade.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/Images/kentrade.png`] },
};
const sections = [["challenge", "The challenge"], ["approach", "Our approach"], ["delivery", "What we delivered"], ["recommendations", "Recommendations"]];

export default function KentradeCaseStudy() {
  return <main className="igc-home kentrade-page" id="main-content">
    <section className="kt-hero home-container" aria-labelledby="kt-title">
      <nav className="kt-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/casestudies">Case studies</Link><span aria-hidden="true">/</span><span aria-current="page">KenTrade</span></nav>
      <div className="kt-opening"><div><p className="kt-intro">Kenya Trade Network Agency</p><h1 id="kt-title">Clearer processes.<br />Connected trade.</h1></div><p>A situational and gap analysis of Kenya’s National Electronic Single Window, with a roadmap for system integration, ERP and business intelligence.</p></div>
      <div className="kt-facts"><Image src={KenTradeLogo} alt="KenTrade" sizes="150px" priority /><dl><div><dt>Contracting agency</dt><dd>Trade Mark Africa</dd></div><div><dt>Project focus</dt><dd>Business process mapping, business intelligence and system integration</dd></div></dl></div>
    </section>

    <nav className="kt-jumps home-container" aria-label="In this case study">{sections.map(([id,label]) => <a key={id} href={`#kt-${id}`}>{label}<ArrowDown size={17} aria-hidden="true" /></a>)}</nav>

    <section className="kt-baseline home-container" aria-labelledby="kt-baseline-title"><div className="kt-baseline-copy"><p>The starting point</p><h2 id="kt-baseline-title">One trade platform.<br />An integration gap.</h2><p>TradeNet provides a single window for trade documentation. Connecting partner government agencies was central to making that network work better.</p></div><figure className="kt-agency-figure"><figcaption>Partner government agency integration<br /><strong>5 of 35 fully integrated</strong></figcaption><div className="kt-agency-grid" aria-hidden="true">{Array.from({length:35},(_,index) => <span key={index} className={index < 5 ? "is-integrated" : undefined} />)}</div><div className="kt-agency-legend" aria-hidden="true"><span><i className="kt-legend-integrated" />Fully integrated</span><span><i />Not fully integrated</span></div><p>Agency integration at the outset of the project.</p></figure></section>

    <section className="kt-section kt-challenge home-container" id="kt-challenge" tabIndex={-1} aria-labelledby="kt-challenge-title"><div className="kt-section-heading kt-illustrated-heading"><div><p className="kt-section-label">The challenge</p><h2 id="kt-challenge-title">Trade depends on<br />more than one system.</h2><p>KenTrade manages the Kenya TradeNet System to simplify cross-border trade. Manual operations, fragmented integration and capacity limitations made that role harder to fulfil.</p></div><figure className="kt-people-scene kt-coordination-scene"><Image src="/Images/case-studies/kentrade/process-coordination.svg" alt="Two colleagues coordinating separate sets of process steps" width={827} height={501} sizes="(max-width: 600px) 90vw, (max-width: 900px) 430px, 38vw" /><figcaption>Coordinating processes across people and agency systems.</figcaption></figure></div><div className="kt-challenge-grid">{challenges.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></section>

    <section className="kt-section kt-approach" id="kt-approach" tabIndex={-1} aria-labelledby="kt-approach-title"><div className="home-container"><div className="kt-section-heading"><div><p className="kt-section-label">Our approach</p><h2 id="kt-approach-title">Map the work.<br />Define the way forward.</h2></div><p>IGC worked with KenTrade on business process mapping and a digital transformation initiative, starting with the realities of its operations and agency partners.</p></div><ol className="kt-approach-steps">{approach.map((item,index) => <li key={item.title}><span aria-hidden="true">0{index+1}</span><h3>{item.title}</h3><p>{item.body}</p></li>)}</ol><details className="kt-constraints"><summary>Delivery constraints<Plus size={19} aria-hidden="true" /></summary><ul>{constraints.map(item => <li key={item}>{item}</li>)}</ul></details></div></section>

    <section className="kt-section kt-delivery home-container" id="kt-delivery" tabIndex={-1} aria-labelledby="kt-delivery-title"><div className="kt-section-heading kt-illustrated-heading"><div><p className="kt-section-label">What we delivered</p><h2 id="kt-delivery-title">From analysis<br />to implementation.</h2><p>The work covered the current-state assessment, a roadmap for preferred systems, and support for procurement, implementation and adoption.</p></div><figure className="kt-people-scene kt-information-scene"><Image src="/Images/case-studies/kentrade/connected-information.svg" alt="Two colleagues reviewing linked documents and analysis panels" width={997} height={421} sizes="(max-width: 600px) 90vw, (max-width: 900px) 460px, 40vw" /><figcaption>Understanding information flows to define system improvements.</figcaption></figure></div><div className="kt-output-list">{outputs.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></section>

    <section className="kt-section kt-recommendations" id="kt-recommendations" tabIndex={-1} aria-labelledby="kt-recommendations-title"><div className="home-container"><div className="kt-section-heading"><div><p className="kt-section-label">Recommendations</p><h2 id="kt-recommendations-title">Priorities for<br />a connected network.</h2></div><p>The case study identifies four priorities for further improvement across TradeNet and its partner government agencies.</p></div><div className="kt-recommendation-grid">{recommendations.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div></div></section>

    <section className="kt-section kt-resources home-container" aria-labelledby="kt-contact-title"><div><p className="kt-section-label">Explore further</p><h2 id="kt-contact-title">Connect your processes<br />to the bigger picture.</h2><p>Explore our business process improvement services, or request the free white paper on Business Process Mapping and IT Consulting.</p><div className="kt-resource-links"><Link href="/solutions/businessprocessimprovement" className="home-text-link">Explore business process improvement<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="mailto:enquiries@infogainconsulting.com?subject=Business%20Process%20Mapping%20and%20IT%20Consulting%20white%20paper" className="home-text-link">Request the white paper<ArrowUpRight size={18} aria-hidden="true" /></a></div></div><div className="kt-contact"><h3>Talk to us about your organization.</h3><Link href="/#contact" className="home-button">Discuss your project<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</a><p>Shadrack Kioko</p><a href="mailto:skioko@infogainconsulting.com">skioko@infogainconsulting.com</a><a href="tel:+254727140583">+254-727-140-583</a></div></section>

    <nav className="kt-next" aria-label="More case studies"><div className="home-container"><Link href="/casestudies" className="home-text-link">All case studies<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/casestudies/mowassco" className="kt-next-study"><span>Next case study</span><strong>Mombasa Water</strong><ArrowUpRight size={25} aria-hidden="true" /></Link></div></nav>
  </main>;
}
