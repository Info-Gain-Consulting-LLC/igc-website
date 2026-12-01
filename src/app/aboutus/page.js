import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import TeamPhoto from "../../../public/Images/team2.jpg";
import { WEBSITE_HOST_URL } from "../lib/constants";
import { team, values } from "./aboutContent";
import "../home.css";
import "./about.css";

const title = "About us | Info Gain Consulting";
const description = "Meet the IGC team and learn about our technology consulting and program management work, with global experience and operations in Kenya since 2016.";
const canonical = `${WEBSITE_HOST_URL}/aboutus`;
export const metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/Images/team2.jpg` }] },
  twitter: { title, description, card: "summary_large_image", images: [`${WEBSITE_HOST_URL}/Images/team2.jpg`] },
};

export default function AboutUs() {
  return <main className="igc-home about-page" id="main-content">
    <section className="about-opening home-container" aria-labelledby="about-title">
      <nav className="about-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">About us</span></nav>
      <div className="about-introduction"><h1 id="about-title">Good people.<br />Thoughtful technology.</h1><div><p>We’re Info Gain Consulting. A technology consulting and program management company helping organizations solve business problems through better processes and systems.</p><div className="about-actions"><a href="#about-team" className="home-text-link">Meet the team<ArrowDown size={18} aria-hidden="true" /></a><Link href="/casestudies" className="home-text-link">Explore our work<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></div>
      <figure className="about-team-photo"><div><Image src={TeamPhoto} alt="The six members of the Info Gain Consulting team together in Kenya" fill priority sizes="(max-width: 1100px) 100vw, 1280px" /></div><figcaption><span>Our team in Kenya</span><span>Working in Kenya since 2016</span></figcaption></figure>
    </section>

    <section className="about-company" aria-labelledby="about-company-title"><div className="home-container"><div className="about-company-grid"><div><p className="about-section-label">Who we are</p><h2 id="about-company-title">Global experience.<br />Local understanding.</h2></div><div className="about-company-copy"><p>Headquartered in the Washington, DC area, with operations in Kenya since 2016, IGC brings technology consulting and program management to the business challenges organizations face every day.</p><p>We’re committed to delivering solutions that support our clients’ success. Our team’s work is grounded in creativity, collaboration and continuous learning.</p><dl className="about-credentials"><div><dt>CMMI Level 3-appraised</dt><dd>Capability Maturity Model Integration</dd></div><div><dt>8(a) certified Small Business</dt><dd>Info Gain Consulting</dd></div></dl></div></div><div className="about-values" aria-label="Our values">{values.map(value => <article key={value.title}><h3>{value.title}</h3><p>{value.text}</p></article>)}</div></div></section>

    <section className="about-team home-container" id="about-team" tabIndex={-1} aria-labelledby="about-team-title"><div className="about-team-heading"><div><p className="about-section-label">The team</p><h2 id="about-team-title">The people behind<br />the work.</h2></div><Link href="/careers" className="home-text-link">Explore careers at IGC<ArrowUpRight size={18} aria-hidden="true" /></Link></div><div className="about-team-grid">{team.map(person => <article key={person.name} aria-labelledby={`team-${person.name.toLowerCase().replaceAll(" ","-")}`}><div className="about-portrait"><Image src={person.image} alt={`Portrait of ${person.name}`} sizes="(max-width: 520px) 90vw, (max-width: 1000px) 45vw, 30vw" /></div><h3 id={`team-${person.name.toLowerCase().replaceAll(" ","-")}`}>{person.name}</h3><p>{person.role}</p></article>)}</div></section>

    <section className="about-connect" aria-labelledby="about-connect-title"><div className="home-container"><div><h2 id="about-connect-title">Let’s make work<br />work better.</h2><p>Have a challenge to work through? Tell us about your organization and the systems your people rely on.</p></div><div className="about-connect-actions"><Link href="/#contact" className="home-button">Talk to our team<ArrowUpRight size={18} aria-hidden="true" /></Link><a href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</a></div></div></section>
  </main>;
}
