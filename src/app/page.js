import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import Team from "../../public/Images/team2.jpg";
import HomeContact from "./components/HomeContact";
import HomeMotion from "./components/HomeMotion";
import ClientMarquee from "./components/ClientMarquee";
import { solutionGroups } from "./data/solutionCatalog";
import "./home.css";

export default function Home() {
  return (
    <main className="igc-home" id="main-content">
      <HomeMotion />
      <section className="home-hero home-container" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-intro">Technology consulting. Human understanding.</p>
          <h1 id="hero-title">Better systems.<br />Better ways<br />to work.</h1>
          <p className="hero-description">We help organizations improve business processes and build systems for case management, procurement, grants and everyday operations.</p>
          <div className="hero-actions"><Link className="home-button" href="/solutions">Find your solution <ArrowUpRight size={19} aria-hidden="true" /></Link><a className="home-text-link" href="#contact">Let’s talk</a></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo"><Image src={Team} alt="The Info Gain Consulting team in Kenya" priority sizes="(max-width: 760px) 100vw, 48vw" fill /></div>
          <div className="hero-note"><span className="hero-note-mark" aria-hidden="true">igc.</span><p><span>Global experience.</span><br /><span>Local understanding.</span></p></div>
          <div className="hero-location"><span className="location-dot" /> Working in Kenya since 2016</div>
        </div>
      </section>
      <ClientMarquee />
      <section className="home-solutions" id="solutions" aria-labelledby="solutions-title"><div className="home-container">
        <div className="home-section-heading"><h2 id="solutions-title">Complexity happens.<br />Let’s make it work.</h2><p>From the first process review to the systems you use every day, we connect your people, information and operations.</p></div>
        <div className="solution-groups">{solutionGroups.map((group) => <article className="solution-group" key={group.id}><h3>{group.label}</h3><p>{group.description}</p><ul>{group.solutions.map(({title, slug, domain}) => <li key={slug}><Link href={`/solutions/${slug}`}><span>{title}{domain && <span className="solution-domain">{domain}</span>}</span><ArrowUpRight size={18} aria-hidden="true" /></Link></li>)}</ul></article>)}</div>
      </div></section>
      <section className="home-work home-container" aria-labelledby="work-title">
        <div className="home-section-heading"><h2 id="work-title">Real challenges.<br />Work that matters.</h2><Link className="home-text-link" href="/casestudies">Explore our case studies <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <div className="work-grid">
          <Link className="work-feature" href="/casestudies/ipoa"><div className="work-image"><Image src="/Images/cms-dashboard.png" alt="IGC case management system showing case status and reporting" width={1218} height={689} sizes="(max-width: 767px) 100vw, (max-width: 1100px) 55vw, 60vw" /></div><div className="work-caption"><div><p>Independent Policing Oversight Authority</p><h3>A clearer view of every case.</h3><p className="work-deliverable">A business intelligence dashboard for real-time monitoring of case progress and performance.</p><span>Case management</span></div><ArrowUpRight size={27} aria-hidden="true" /></div></Link>
          <div className="work-secondary"><Link href="/casestudies/kentrade" className="work-project"><Image src="/Images/clients/kentrade_logo.png" width={160} height={75} alt="KenTrade" /><h3>Helping trade<br />move forward.</h3><p>A gap-analysis roadmap for system integration, ERP deployment and business intelligence at KenTrade.</p><span>Read the case study <ArrowUpRight size={18} aria-hidden="true" /></span></Link><Link href="/casestudies/mowassco" className="work-project work-project-water"><div className="work-caption"><h3>Better processes.<br />Essential services.</h3><ArrowUpRight size={24} aria-hidden="true" /></div><p>Documented billing, finance, HR and procurement processes for Mombasa Water’s ERP upgrade.</p></Link></div>
        </div>
      </section>
      <section className="home-about"><div className="home-container about-grid"><h2>Close to your team.<br />Committed to<br />the bigger picture.</h2><div><p>We’re Info Gain Consulting, a technology consulting and program management company headquartered in the Washington, DC area, with operations in Kenya since 2016.</p><p>We bring global experience and local understanding to the business problems that matter to you. Our work starts by listening, and succeeds when your people can work better.</p><ul className="about-credentials"><li><Check size={18} aria-hidden="true" /> CMMI Level 3-appraised</li><li><Check size={18} aria-hidden="true" /> 8(a) certified Small Business</li></ul><Link className="home-text-link" href="/aboutus">Meet the people behind the work <ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>
      <HomeContact />
    </main>
  );
}
