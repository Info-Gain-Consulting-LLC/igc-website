import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, ChevronDown } from "lucide-react";
import CareersImage from "../../../public/Images/careers.jpg";
import { WEBSITE_HOST_URL } from "../lib/constants";
import jobs from "../data/jobs.json";
import { groupJobListings } from "./jobListings";
import "../home.css";
import "./careers.css";

// Re-evaluate published deadlines as recruitment dates pass in Kenya.
export const revalidate = 3600;
const title = "Careers | Info Gain Consulting";
const description = "Explore career opportunities at IGC and meet a team that values creativity, collaboration and continuous learning.";
const canonical = `${WEBSITE_HOST_URL}/careers`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/igcmeta.png`] },
};

function JobList({ entries, previous = false }) {
  return <ul className="careers-job-list">{entries.map(job => <li key={job.id}><Link href={`/careers/${job.id}`} aria-labelledby={`career-role-${job.id}`} aria-describedby={`career-location-${job.id} career-deadline-${job.id}`}><div className="careers-job-title"><h3 id={`career-role-${job.id}`}>{job.title}</h3><span>{previous ? "View past role" : "View role details"}<ArrowUpRight size={17} aria-hidden="true" /></span></div><div className="careers-job-location" id={`career-location-${job.id}`}><span className="careers-field-label">Location</span><p>{job.location}</p></div><div className="careers-job-deadline" id={`career-deadline-${job.id}`}><span className="careers-field-label">{previous ? "Deadline passed" : job.deadline ? "Apply by" : "Check application deadline"}</span><p>{job.deadline ? <time dateTime={job.deadline}>{job.applicationDeadline.replace(/^[A-Za-z]+, /, "")}</time> : job.applicationDeadline || "See role details"}</p></div><ArrowUpRight className="careers-row-arrow" size={24} aria-hidden="true" /></Link></li>)}</ul>;
}

export default function Careers() {
  const { current, previous } = groupJobListings(jobs);
  const hasOpenings = current.length > 0;
  return <main className="igc-home careers-page" id="main-content">
    <section className="careers-hero home-container" aria-labelledby="careers-title"><nav className="careers-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Careers</span></nav><div className="careers-opening"><h1 id="careers-title">Good people.<br />Meaningful work.</h1><div><p className="careers-hiring-status">{hasOpenings ? "Explore our current opportunities." : "No current openings listed."}</p><p>Explore the work of a technology consulting and program management team.</p><div className="careers-actions">{hasOpenings ? <a href="#career-opportunities" className="home-text-link">View opportunities<ArrowDown size={18} aria-hidden="true" /></a> : <a href="mailto:hiring@infogainconsulting.com" className="home-text-link">Recruitment enquiries<ArrowUpRight size={18} aria-hidden="true" /></a>}<Link href="/aboutus#about-team" className="home-text-link">Meet our team<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></div></section>

    <section className="careers-opportunities home-container" id="career-opportunities" tabIndex={-1} aria-labelledby="opportunities-title"><div className="careers-section-heading"><h2 id="opportunities-title">Opportunities at IGC</h2>{hasOpenings && <p>Review the location, deadline and full role details before preparing an application.</p>}</div>{hasOpenings ? <JobList entries={current} /> : <div className="careers-no-openings"><h3>Questions about future opportunities?</h3><p>Check back for new roles. For recruitment enquiries, you can contact our hiring team directly.</p><a href="mailto:hiring@infogainconsulting.com" className="home-text-link">Contact the hiring team<ArrowUpRight size={18} aria-hidden="true" /></a></div>}{previous.length > 0 && <details className="careers-previous" open={hasOpenings}><summary className="careers-previous-heading"><h3>Previous opportunities</h3><span>Application deadlines passed<ChevronDown size={19} aria-hidden="true" /></span></summary><JobList entries={previous} previous /></details>}{hasOpenings && <div className="careers-application-note"><h3>Applying for a role</h3><p>Each role includes its requirements and application instructions. Follow those instructions and include the documents requested for that opportunity.</p></div>}</section>

    <section className="careers-working" aria-labelledby="careers-working-title"><div className="home-container"><div className="careers-working-grid"><div className="careers-conversation-photo"><Image src={CareersImage} alt="An interview conversation around a table" sizes="(max-width: 900px) 100vw, 50vw" /></div><div className="careers-working-copy"><p className="careers-section-label">Working at IGC</p><h2 id="careers-working-title">Work across processes,<br />systems and people.</h2><p>Our projects span business process mapping, software systems, infrastructure and user adoption. At IPOA, that work connected complaints handling, investigations, records and legal processes in a case management platform.</p><p>For KenTrade, questionnaires, workshops and site surveys helped assess operations across partner government agencies. The work brought together process analysis, system integration, phased implementation and change management.</p><Link href="/casestudies" className="home-text-link">See the work we do<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></div></section>

    <section className="careers-contact home-container" aria-labelledby="careers-contact-title"><div><h2 id="careers-contact-title">Questions about<br />careers at IGC?</h2><p>Contact our hiring team for recruitment enquiries. If your question relates to a listed role, include its title.</p></div><a href="mailto:hiring@infogainconsulting.com" className="home-text-link">hiring@infogainconsulting.com<ArrowUpRight size={18} aria-hidden="true" /></a></section>
  </main>;
}
