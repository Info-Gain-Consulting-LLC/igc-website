import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./home.css";
import "./not-found.css";

export const metadata = { title: "Page not found | Info Gain Consulting", robots: { index: false, follow: true } };

export default function NotFound() {
  return <main className="igc-home not-found-page" id="main-content">
    <div className="home-container">
      <section className="not-found-intro" aria-labelledby="not-found-title">
        <div className="not-found-sign" aria-hidden="true"><span>404</span><p>Page not found</p></div>
        <div className="not-found-message">
          <p className="not-found-status">Error 404</p>
          <h1 id="not-found-title">We can’t find that page.</h1>
          <p className="not-found-explanation">The page may have moved, or the address may be incorrect. You can return home or explore IGC below.</p>
          <div className="not-found-actions"><Link href="/" className="home-button">Return home<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/#contact" className="home-text-link">Contact IGC<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        </div>
      </section>
      <nav className="not-found-destinations" aria-label="Explore IGC">
        <Link href="/solutions"><div><h2>Our solutions</h2><p>Systems and services for your organization.</p></div><ArrowUpRight size={22} aria-hidden="true" /></Link>
        <Link href="/casestudies"><div><h2>Our work</h2><p>Explore our projects and client case studies.</p></div><ArrowUpRight size={22} aria-hidden="true" /></Link>
      </nav>
    </div>
  </main>;
}
