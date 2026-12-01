"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check } from "lucide-react";

export default function ArticleActions() {
  const [state,setState] = useState("idle");
  const [url,setUrl] = useState("");
  const timer = useRef(null);
  const manual = useRef(null);
  useEffect(() => () => clearTimeout(timer.current),[]);
  useEffect(() => { if (state === "error") { manual.current?.focus(); manual.current?.select(); } },[state]);
  async function copy() {
    clearTimeout(timer.current);
    const link = window.location.origin + window.location.pathname;
    setUrl(link);
    setState("copying");
    try {
      await navigator.clipboard.writeText(link);
      setState("copied");
      timer.current = setTimeout(() => setState("idle"),3000);
    } catch { setState("error"); }
  }
  return <div className="insight-share"><button type="button" className="home-text-link" onClick={copy} disabled={state === "copying"}>{state === "copied" ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}{state === "copied" ? "Copied" : state === "copying" ? "Copying…" : "Copy link"}</button><span className="insight-share-status" role="status">{state === "copied" ? "Link copied to clipboard." : state === "error" ? "Copy this URL using your device’s copy command." : ""}</span>{state === "error" && <label className="insight-manual-copy">Article URL<input ref={manual} readOnly value={url} onFocus={event => event.target.select()} /></label>}</div>;
}
