import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { solutionGroups } from "../data/solutionCatalog";
import { WEBSITE_HOST_URL } from "../lib/constants";
import SolutionsMotion from "./SolutionsMotion";
import SolutionJumps from "./SolutionJumps";
import "../home.css";
import "./solutions.css";

const title = "Our solutions | Info Gain Consulting";
const description = "Explore IGC’s consulting, Software SaaS and AI-enabled digital transformation services, including business processes, ICT infrastructure, enterprise platforms and operational analytics.";

const implementations = {
  casemanagementsolution: {
    text: "At IPOA, IGC delivered a business intelligence dashboard for real-time monitoring of case progress and performance.",
    href: "/casestudies/ipoa",
    label: "Read the IPOA case study",
  },
  businessprocessimprovement: {
    text: "For KenTrade, IGC’s gap analysis provided a roadmap for system integration, ERP deployment and business intelligence tools.",
    href: "/casestudies/kentrade",
    label: "Read the KenTrade case study",
  },
};

export const metadata = {
  title,
  description,
  alternates: { canonical: `${WEBSITE_HOST_URL}/solutions` },
  openGraph: {
    title,
    description,
    url: `${WEBSITE_HOST_URL}/solutions`,
    type: "website",
    images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }],
  },
  twitter: { card: "summary_large_image", title, description, images: [`${WEBSITE_HOST_URL}/igcmeta.png`] },
};

export default function SolutionsPage() {
  return (
    <main className="igc-home solutions-page" id="main-content">
      <SolutionsMotion />
      <section className="solutions-hero home-container" aria-labelledby="solutions-page-title">
        <div className="solutions-hero-copy">
          <nav className="solutions-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Our solutions</span></nav>
          <h1 id="solutions-page-title">AI-ENABLED DIGITAL TRANSFORMATION</h1>
          <p>Make room for the work that matters. Find the right tools, processes and technology to help your people move forward.</p>
        </div>
        <SolutionJumps groups={solutionGroups.map(({ id, label, summary }) => ({ id, label, summary }))} />
      </section>

      {solutionGroups.map((group) => (
        <section className={`catalog-section catalog-${group.id}`} id={group.id} key={group.id} aria-labelledby={`${group.id}-title`} tabIndex={-1}>
          <div className="home-container catalog-layout">
            <div className="catalog-intro"><h2 id={`${group.id}-title`}>{group.label}</h2><p>{group.summary}.</p></div>
            <ul className="catalog-list">{group.solutions.map((solution) => {
              const evidence = implementations[solution.slug];
              return <li key={solution.slug}>
                <Link href={`/solutions/${solution.slug}`} className="catalog-link"><div><h3>{solution.title}</h3><p>{solution.description}</p></div><span className="catalog-link-icon"><ArrowUpRight size={23} aria-hidden="true" /></span></Link>
                {evidence && <aside className="catalog-evidence" aria-label={`Implementation example for ${solution.title}`}>
                  <p>{evidence.text}</p><Link className="catalog-evidence-link" href={evidence.href}>{evidence.label}<ArrowUpRight size={17} aria-hidden="true" /></Link>
                  {solution.slug === "casemanagementsolution" && <figure className="solutions-preview">
                    <div className="solutions-preview-image"><Image src="/Images/cms-dashboard.png" alt="IGC case management dashboard with case progress, reporting and workload information" width={1218} height={689} sizes="(max-width: 767px) 100vw, 160px" /></div>
                    <figcaption><span>Case management system</span><Link href="/solutions/casemanagementsolution">See case management<ArrowUpRight size={18} aria-hidden="true" /></Link></figcaption>
                  </figure>}
                </aside>}
              </li>;
            })}</ul>
          </div>
        </section>
      ))}

      <section className="solutions-contact" aria-labelledby="solutions-contact-title"><div className="home-container solutions-contact-inner"><div><h2 id="solutions-contact-title">Start with the challenge.<br />We’ll work out the solution.</h2><p>You don’t need to have it all mapped out. Tell us what could work better, and we’ll take it from there.</p></div><Link href="/#contact" className="home-button">Let’s talk <ArrowUpRight size={19} aria-hidden="true" /></Link></div></section>
    </main>
  );
}
