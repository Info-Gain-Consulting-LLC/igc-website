import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import jobs from "../../data/jobs.json";
import { WEBSITE_HOST_URL } from "../../lib/constants";
import { groupJobListings } from "../jobListings";
import RoleContent, { buildRoleSections } from "./RoleContent";
import "../../home.css";
import "./role.css";

export const revalidate = 3600;
export function generateStaticParams() { return jobs.map(job => ({ id: String(job.id) })); }
function findJob(id) { return jobs.find(job => String(job.id) === id); }

export async function generateMetadata({ params }) {
  const { id } = await params;
  const job = findJob(id);
  if (!job) return { title: "Role not found | Info Gain Consulting", robots: { index: false, follow: false } };
  const title = `${job.title} | Careers at Info Gain Consulting`;
  const description = `Read the ${job.title} role description, requirements and original application instructions for ${job.location}.`;
  const canonical = `${WEBSITE_HOST_URL}/careers/${job.id}`;
  return { title, description, alternates: { canonical }, openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }] }, twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/igcmeta.png`] } };
}

const jumpSections = [
  ["role-job-summary", "Role overview"], ["role-key-responsibilities", "Responsibilities"],
  ["role-qualifications", "Qualifications"], ["role-technical-skills", "Skills"],
  ["role-what-we-offer", "What we offer"], ["role-how-to-apply", "Application instructions"],
];

export default async function CareerRole({ params }) {
  const { id } = await params;
  const job = findJob(id);
  if (!job) notFound();
  const { current, previous } = groupJobListings(jobs);
  const archived = previous.some(item => item.id === job.id);
  const listing = [...current, ...previous].find(item => item.id === job.id);
  const sections = buildRoleSections(job.content);
  const availableJumps = jumpSections.filter(([target]) => sections.some(section => section.id === target));
  const others = [...current, ...previous].filter(item => item.id !== job.id);

  return <main className="igc-home career-role-page" id="main-content">
    <section className="role-hero home-container" aria-labelledby="role-title"><nav className="role-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/careers">Careers</Link><span aria-hidden="true">/</span><span aria-current="page">{job.title}</span></nav><div className="role-opening"><div><p className="role-listing-type">{archived ? "Previous opportunity" : listing.deadline ? "Career opportunity" : "Role details"}</p><h1 id="role-title">{job.title}</h1></div><dl className="role-facts"><div><dt>Location</dt><dd>{job.location}</dd></div><div><dt>Application deadline</dt><dd>{listing.deadline ? <time dateTime={listing.deadline}>{job.applicationDeadline}</time> : job.applicationDeadline || "Contact the hiring team"}</dd></div></dl></div>{archived ? <div className="role-deadline-notice"><div><h2>Application deadline passed</h2><p>This listing is retained for reference. The role description and application instructions below are from the original opportunity.</p></div><Link href="/careers#career-opportunities" className="home-text-link">View careers<ArrowUpRight size={18} aria-hidden="true" /></Link></div> : <div className="role-open-actions"><a href="#role-how-to-apply" className="home-button">Read application instructions<ArrowDown size={18} aria-hidden="true" /></a><Link href="/careers" className="home-text-link">All opportunities<ArrowUpRight size={18} aria-hidden="true" /></Link></div>}</section>

    <div className="role-reading-layout home-container"><aside className="role-sidebar"><nav aria-label="In this role"><p>In this role</p>{availableJumps.map(([target,label]) => <a href={`#${target}`} key={target}>{label}<ArrowDown size={15} aria-hidden="true" /></a>)}</nav><div className="role-sidebar-contact"><p>Questions about this listing?</p><a href={`mailto:hiring@infogainconsulting.com?subject=${encodeURIComponent(`Enquiry about ${job.title}`)}`}>Contact the hiring team<ArrowUpRight size={16} aria-hidden="true" /></a></div></aside><RoleContent sections={sections} archived={archived} /></div>

    <section className="role-other-opportunities" aria-labelledby="other-roles-title"><div className="home-container"><div className="role-other-heading"><h2 id="other-roles-title">Other listed roles</h2><Link href="/careers" className="home-text-link">All opportunities<ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className="role-other-grid">{others.map(item => <Link href={`/careers/${item.id}`} key={item.id}><span>{previous.some(past => past.id === item.id) ? "Previous opportunity" : "Role details"}</span><h3>{item.title}</h3><p>{item.location}</p><ArrowUpRight size={23} aria-hidden="true" /></Link>)}</div></div></section>
  </main>;
}
