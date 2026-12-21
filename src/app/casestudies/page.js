import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CaseDashboard from "../../../public/Images/cms-dashboard.png";
import IpoaLogo from "../../../public/Images/clients/ipoa_logo.png";
import KentradeLogo from "../../../public/Images/clients/kentrade_logo.png";
import MowasscoLogo from "../../../public/Images/mowassco.png";
import { WEBSITE_HOST_URL } from "../lib/constants";
import "../home.css";
import "./case-studies.css";

const title = "Case studies | Info Gain Consulting";
const description = "Explore IGC’s work in case management, trade facilitation and water services, with case studies from IPOA, KenTrade and Mombasa Water.";
const canonical = `${WEBSITE_HOST_URL}/casestudies`;
export const metadata = {
  title, description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/igcmeta.png`] },
};

const projects = [
  {
    slug: "kentrade", logo: KentradeLogo, logoAlt: "KenTrade", category: "Trade facilitation",
    client: "Kenya Trade Network Agency", heading: "A roadmap for better-connected trade.",
    service: "Business process mapping and system integration",
    delivered: "A situational and gap analysis mapping the path to system integration, ERP deployment and business intelligence at KenTrade.",
    agency: "Trade Mark Africa",
  },
  {
    slug: "mowassco", logo: MowasscoLogo, logoAlt: "Mombasa Water", category: "Water and sanitation",
    client: "Mombasa Water Supply and Sanitation Company", heading: "Better processes for essential services.",
    service: "Business process mapping and ERP upgrade",
    delivered: "Documented core processes across billing, finance, HR, procurement and technical operations to support Mombasa Water’s ERP upgrade.",
    agency: "The World Bank — Kenya Water Security and Climate Resilience Project",
  },
];

export default function CaseStudies() {
  return (
    <main className="igc-home studies-page" id="main-content">
      <section className="studies-hero home-container" aria-labelledby="studies-title">
        <nav className="studies-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Case studies</span></nav>
        <div className="studies-opening">
          <h1 id="studies-title">Our work,<br />in practice.</h1>
          <p>Different organizations. Shared challenges. Explore how we connect processes, people and systems across oversight, trade and essential services.</p>
        </div>
      </section>

      <section className="studies-projects home-container" aria-label="Case studies">
        <article className="studies-feature">
          <Link href="/casestudies/ipoa" className="studies-feature-link" aria-labelledby="ipoa-study-title">
            <div className="studies-feature-visual">
              <div className="studies-feature-image"><Image src={CaseDashboard} alt="IGC case management interface showing case status and reporting" priority sizes="(max-width: 700px) 100vw, 55vw" /></div>
              <p>IGC case management system</p>
            </div>
            <div className="studies-feature-copy">
              <Image className="studies-client-logo" src={IpoaLogo} alt="IPOA" sizes="150px" />
              <p className="studies-domain">Oversight and accountability</p>
              <h2 id="ipoa-study-title">A connected view of casework.</h2>
              <p className="studies-client">Independent Policing Oversight Authority</p>
              <p className="studies-delivered">A digital platform connecting records, complaints, investigations and legal processes, with a business intelligence dashboard to monitor case progress.</p>
              <dl className="studies-agency"><dt>Contracting agency</dt><dd>US State Department, Bureau of International Narcotics and Law Enforcement Affairs (INL)</dd></dl>
              <span className="studies-read">Read the IPOA case study<ArrowUpRight size={20} aria-hidden="true" /></span>
            </div>
          </Link>
        </article>

        <div className="studies-related">
          {projects.map(project => (
            <article key={project.slug}>
              <Link href={`/casestudies/${project.slug}`} className="studies-project-row" aria-labelledby={`${project.slug}-study-title`}>
                <div className="studies-project-identity"><Image className="studies-client-logo" src={project.logo} alt={project.logoAlt} sizes="150px" /><p>{project.category}</p></div>
                <div className="studies-project-story"><p className="studies-client">{project.client}</p><h2 id={`${project.slug}-study-title`}>{project.heading}</h2><p className="studies-service">{project.service}</p></div>
                <div className="studies-project-detail"><p className="studies-delivered">{project.delivered}</p><dl className="studies-agency"><dt>Contracting agency</dt><dd>{project.agency}</dd></dl><span className="studies-read">Read the case study<ArrowUpRight size={20} aria-hidden="true" /></span></div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="studies-contact" aria-labelledby="studies-contact-title"><div className="home-container"><div><h2 id="studies-contact-title">What could work better<br />in your organization?</h2><p>Tell us about your processes, systems and the challenges your team is working through.</p></div><Link href="/#contact" className="home-button">Let’s talk about your project<ArrowUpRight size={18} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
