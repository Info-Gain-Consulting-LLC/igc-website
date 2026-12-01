import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { getInsights, getInsightBySlug } from "@/data/insights";
import { solutionGroups } from "@/app/data/solutionCatalog";
import { WEBSITE_HOST_URL } from "../../lib/constants";
import ArticleActions from "../ArticleActions";
import ArticleBody from "../ArticleBody";
import ArticleJumps from "../ArticleJumps";
import InsightMedia from "../InsightMedia";
import "../../home.css";
import "../insights.css";

export async function generateStaticParams() { return (await getInsights()).map(post => ({slug:post.slug})); }

export async function generateMetadata({ params }) {
  const {slug} = await params;
  const post = await getInsightBySlug(slug);
  if (!post) return { title: "Article not found | Info Gain Consulting", robots: {index:false} };
  const title = `${post.title} | IGC Insights`;
  const url = `${WEBSITE_HOST_URL}/insights/${post.slug}`;
  return { title, description:post.summary, alternates:{canonical:url}, openGraph:{title,description:post.summary,url,type:"article",publishedTime:post.publishedAtISO,authors:[post.author.name],images:[{url:post.coverImage ? new URL(post.coverImage.src,WEBSITE_HOST_URL).href : `${WEBSITE_HOST_URL}/igcmeta.png`}]},twitter:{card:"summary_large_image",title,description:post.summary} };
}

export default async function InsightArticle({ params }) {
  const {slug} = await params;
  const post = await getInsightBySlug(slug);
  if (!post) notFound();
  const headings = post.body.filter(block => block.type === "heading");
  const related = solutionGroups.flatMap(group => group.solutions).find(solution => solution.slug === post.relatedSolutionSlug);
  return <main className="igc-home insight-article-page" id="main-content">
    <header className="insight-article-header home-container"><nav className="insights-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/insights">Insights</Link><span aria-hidden="true">/</span><span aria-current="page">{post.title}</span></nav><div className="insight-article-title"><div className="insight-meta"><span className="insight-category">{post.category}</span><time dateTime={post.publishedAtISO}>{post.publishedAt}</time><span>{post.readingTime}</span></div><h1>{post.title}</h1><p className="insight-deck">{post.summary}</p><p className="insight-byline">{post.author.name}{post.author.role && <span>{post.author.role} at Info Gain Consulting</span>}</p>{post.sourceUrl && <p className="insight-source-note">Originally published on LinkedIn.</p>}</div></header>
    <InsightMedia image={post.coverImage} variant="hero" priority />
    <div className={`insight-reading-layout home-container${headings.length ? "" : " insight-reading-no-index"}`}>{headings.length > 0 && <aside><ArticleJumps headings={headings} /></aside>}<div className="insight-reading-column"><article aria-label={post.title}><ArticleBody blocks={post.body} /></article><div className="insight-article-tools"><ArticleActions />{post.sourceUrl && <a className="home-text-link" href={post.sourceUrl}>Read the original on LinkedIn<ArrowUpRight size={17} aria-hidden="true" /></a>}</div></div></div>
    <section className="insights-closing" aria-labelledby="insight-next-title"><div className="home-container"><div><h2 id="insight-next-title">Explore the work behind the ideas.</h2><Link href="/insights" className="home-text-link"><ArrowLeft size={17} aria-hidden="true" />Back to all insights</Link></div><div>{related && post.relatedSolutionContext && <p className="insight-related-context">{post.relatedSolutionContext}</p>}{related && <Link className="insight-related" href={`/solutions/${related.slug}`}><span>Related IGC solution</span><strong>{related.title}</strong><span>{related.description}</span></Link>}<Link href="/#contact" className="home-text-link">Talk to IGC<ArrowUpRight size={18} aria-hidden="true" /></Link></div></div></section>
  </main>;
}
