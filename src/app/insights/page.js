import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getInsightPreviews } from "@/data/insights";
import { WEBSITE_HOST_URL } from "../lib/constants";
import InsightsFeed from "./InsightsFeed";
import "../home.css";
import "./insights.css";

const title = "Insights & News | Info Gain Consulting";
const description = "Perspectives on technology, systems and regional development, alongside company news from IGC.";
export const metadata = { title, description, alternates: { canonical: `${WEBSITE_HOST_URL}/insights` }, openGraph: { title, description, url: `${WEBSITE_HOST_URL}/insights`, type: "website", images: [{ url: `${WEBSITE_HOST_URL}/igcmeta.png` }] } };

export default async function Insights() {
  const posts = await getInsightPreviews();
  return <main className="igc-home insights-page" id="main-content">
    <header className="insights-hero home-container"><nav className="insights-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Insights</span></nav><div className="insights-opening"><h1>Insights &amp; news.</h1><p>Perspectives on technology, systems and regional development. Follow IGC’s company milestones, contract and grant updates here too.</p></div></header>
    <InsightsFeed posts={posts} />
    <section className="insights-closing" aria-labelledby="insights-next-title"><div className="home-container"><h2 id="insights-next-title">Put ideas into practice.</h2><div><p>Explore the systems and services behind our work, or talk to us about your organization.</p><div className="insights-closing-links"><Link href="/solutions" className="home-text-link">Explore our solutions<ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/#contact" className="home-text-link">Talk to IGC<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></div></section>
  </main>;
}
