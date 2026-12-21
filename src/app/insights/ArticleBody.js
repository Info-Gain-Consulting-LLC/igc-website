import { Fragment } from "react";
import InsightMedia from "./InsightMedia";

function TextBlock({ block }) {
  if (block.type === "heading") { const Heading = block.level === 3 ? "h3" : "h2"; return <Heading id={block.id} tabIndex={-1}>{block.text}</Heading>; }
  if (block.type === "paragraphs") return <div>{block.paragraphs.map((text,i) => <p key={i}>{text}</p>)}</div>;
  if (block.type === "bullets") return <ul>{block.items.map((text,i) => <li key={i}>{text}</li>)}</ul>;
  if (block.type === "quote") return <blockquote><p>{block.text}</p>{block.citation && <cite>{block.citation}</cite>}</blockquote>;
  return null;
}

export default function ArticleBody({ blocks }) {
  return <div className="insight-prose">{blocks.map((block,index) => <Fragment key={block.id || index}><TextBlock block={block} /><InsightMedia image={block.image} /></Fragment>)}</div>;
}
