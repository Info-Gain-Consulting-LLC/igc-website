"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InsightMedia, { insightHeroSizes } from "./InsightMedia";

const filters = [["All",null],["Insights","Insight"],["Company News","Company News"]];

function Preview({ post, featured = false }) {
  return <article className={featured ? `insight-feature${post.coverImage?.src ? " insight-feature-with-media" : ""}` : "insight-preview"}>
    <div className="insight-preview-heading"><div className="insight-meta"><span className="insight-category">{post.category}</span><time dateTime={post.publishedAtISO}>{post.publishedAt}</time><span>{post.readingTime}</span></div><h2><Link href={`/insights/${post.slug}`}>{post.title}</Link></h2></div>
    <div className="insight-preview-copy"><p>{post.summary}</p><p className="insight-byline">{post.author.name}{post.author.role && <span>{post.author.role}</span>}</p><Link className="home-text-link" href={`/insights/${post.slug}`}>Read article<ArrowUpRight size={18} aria-hidden="true" /></Link></div>
    <InsightMedia image={post.coverImage} variant="card" showCaption={false} sizes={featured ? "(max-width: 600px) calc(100vw - 86px), (max-width: 900px) 40vw, (max-width: 1100px) 48vw, 640px" : insightHeroSizes} />
  </article>;
}

export default function InsightsFeed({ posts }) {
  const [selected, setSelected] = useState("All");
  const allFilter = useRef(null);
  const category = filters.find(([label]) => label === selected)[1];
  const visible = posts.filter(post => !category || post.category === category);
  const [featured,...rest] = visible;
  return <section className="insights-feed home-container" aria-label="Browse insights and news">
    <div className="insights-filter-bar"><div className="insights-filters" role="group" aria-label="Filter by category">{filters.map(([label,value],index) => <button ref={index === 0 ? allFilter : undefined} key={label} type="button" aria-pressed={selected === label} onClick={() => setSelected(label)}>{label}<span aria-hidden="true">{posts.filter(post => !value || post.category === value).length}</span></button>)}</div><p className="insights-result-count" role="status" aria-live="polite">{visible.length} {visible.length === 1 ? "article" : "articles"}</p></div>
    <div id="insights-results">{featured ? <><Preview post={featured} featured />{rest.length > 0 && <div className="insights-more" aria-label="More articles">{rest.map(post => <Preview key={post.slug} post={post} />)}</div>}</> : <div className="insights-empty"><h2>{selected === "Company News" ? "No company news published yet." : "No articles published yet."}</h2><p>{posts.length ? "Explore our published insights while we prepare future updates." : "Check back for perspectives and updates from IGC."}</p>{posts.length > 0 && <button type="button" className="home-text-link" onClick={() => { setSelected("All"); allFilter.current?.focus(); }}>View all insights<ArrowUpRight size={18} aria-hidden="true" /></button>}</div>}</div>
  </section>;
}
