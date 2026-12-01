import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { WEBSITE_HOST_URL } from "@/app/lib/constants";
import DashboardGallery from "./DashboardGallery";
import { analyticsDashboards, analyticsCapabilities, analyticsBenefits } from "./analyticsContent";
import "../../home.css";
import "./analytics.css";

const title = "Data analytics and visualization | Info Gain Consulting";
const description = "Connect data sources, build dashboards and explore operational insights with IGC’s data analytics and visualization services.";
const canonical = `${WEBSITE_HOST_URL}/solutions/dataanalyticsandvisualization`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/dashboards/people-analytics-dashboard.png` }] },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/Images/dashboards/people-analytics-dashboard.png`] },
};
const stages = [
  ["Data assessment", "Analyze your current data sources and requirements."],
  ["Solution design", "Create a dashboard and analytics architecture around your needs."],
  ["Development", "Build and configure your analytics solution."],
  ["Deployment", "Implement the solution and train your team on the new systems."],
];
export default function DataAnalyticsVisualizationPage() {
  return <main className="igc-home analytics-page" id="main-content">
    <section className="analytics-hero home-container" aria-labelledby="analytics-title"><nav className="analytics-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/solutions">Our solutions</Link><span aria-hidden="true">/</span><span aria-current="page">Data analytics & visualization</span></nav><div className="analytics-opening"><div><p className="analytics-service-name">Data analytics and visualization</p><h1 id="analytics-title">See the detail.<br />Find the next step.</h1></div><div className="analytics-hero-copy"><p>Bring data from your systems into dashboards your team can use. Explore trends, follow performance and turn complex information into a clearer view of your operations.</p><div className="analytics-actions"><Link href="/#contact" className="home-button">Discuss your data<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="#analytics-examples" className="home-text-link">Explore the dashboards<ArrowDown size={18} aria-hidden="true" /></a></div></div></div></section>
    <section className="analytics-examples home-container" id="analytics-examples" aria-labelledby="analytics-examples-title" tabIndex={-1}><h2 id="analytics-examples-title">Different questions. A clearer view.</h2><DashboardGallery dashboards={analyticsDashboards} /></section>
    <section className="analytics-capabilities" aria-labelledby="analytics-capabilities-title"><div className="home-container"><div className="analytics-section-heading"><h2 id="analytics-capabilities-title">From connected data<br />to useful insight.</h2><p>Build around the questions your organization needs to answer, with tools to explore the detail behind the headline.</p></div><div className="analytics-capability-grid">{analyticsCapabilities.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></div></section>
    <section className="analytics-evidence home-container" aria-labelledby="analytics-evidence-title"><div className="analytics-evidence-client"><Image src="/Images/clients/ipoa_logo.png" alt="Independent Policing Oversight Authority" width={180} height={100} /><p>Independent Policing<br />Oversight Authority</p><span>Implementation in practice</span></div><div className="analytics-evidence-copy"><h2 id="analytics-evidence-title">A clearer view<br />of case progress.</h2><p>At IPOA, IGC developed a business intelligence dashboard for real-time monitoring of case progress and performance.</p><Link href="/casestudies/ipoa" className="home-text-link">Read the IPOA case study<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
    <section className="analytics-process" aria-labelledby="analytics-process-title"><div className="home-container"><div className="analytics-section-heading"><h2 id="analytics-process-title">Start with the question.<br />Build the right view.</h2><p>Work from your data sources and requirements through design, development and team adoption.</p></div><ol className="analytics-stages">{stages.map(([heading,body],index) => <li key={heading}><span className="analytics-stage-number" aria-hidden="true">0{index + 1}</span><h3>{heading}</h3><p>{body}</p></li>)}</ol></div></section>
    <section className="analytics-benefits home-container" aria-labelledby="analytics-benefits-title"><div className="analytics-section-heading"><h2 id="analytics-benefits-title">Insight that supports<br />everyday decisions.</h2><p>Make reporting, performance monitoring and operational analysis easier to work with across your organization.</p></div><div className="analytics-benefit-grid">{analyticsBenefits.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.description}</p></article>)}</div></section>
    <section className="analytics-contact" aria-labelledby="analytics-contact-title"><div className="home-container"><div><h2 id="analytics-contact-title">Let’s work through<br />your data questions.</h2><p>Tell us about your data sources, reporting needs and the decisions you want to support. We’ll explore the next step together.</p></div><Link href="/#contact" className="home-button">Discuss your data<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
  </main>;
}
