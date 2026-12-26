"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { answerQuestion } from "@/lib/portfolio-search";
import styles from "./ask-zhaox.module.css";

export function AskButton({ compact = false }: { compact?: boolean }) {
  return <button type="button" className={compact ? styles.compact : styles.launch} aria-label="Ask ZhaoX" title="Ask ZhaoX" aria-haspopup="dialog"
    onClick={() => document.querySelector<HTMLDialogElement>("#ask-zhaox")?.showModal()}>
    <Image alt="" src="/brand/zhaox-ai-avatar.jpg" width="40" height="40" />{!compact && <span>Ask ZhaoX</span>}
  </button>;
}

export function AskZhaoX() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [submitted, submit] = useState("");
  const answer = answerQuestion(submitted)?.item;
  const ask = (value: string) => { setQuery(value); submit(value.trim()); };
  return <>
    <AskButton />
    <dialog id="ask-zhaox" className={styles.dialog} ref={dialog} aria-labelledby="ask-title">
      <div className="flex items-center justify-between">
        <h2 id="ask-title">Ask <span className="gradient-text">ZhaoX</span></h2>
        <button type="button" className={styles.close} aria-label="Close" onClick={() => dialog.current?.close()}>×</button>
      </div>
      <p>Search my portfolio for a short answer and its source. Your question stays in this browser.</p>
      <div className={styles.prompts}>
        {["What have you built?", "How do you approach a product?", "What stack do you use?"].map(question =>
          <button key={question} onClick={() => ask(question)}>{question}</button>)}
      </div>
      <form onSubmit={event => { event.preventDefault(); ask(query); }}>
        <input autoFocus aria-label="Portfolio question" placeholder="Ask about my work…" value={query}
          maxLength={250} onChange={event => setQuery(event.target.value)} />
        <button className="button-link button-link--primary" disabled={!query.trim()}>Ask</button>
      </form>
      <div aria-live="polite">{submitted && <div className={styles.result}>
        <p>{answer?.text ?? "I couldn’t match that to a published answer. Try asking about a project, the Lab or my background."}</p>
        <Link href={answer?.href ?? "/contact"} className="text-link" onClick={() => dialog.current?.close()}>{answer?.title ?? "Contact"} →</Link>
      </div>}</div>
    </dialog>
  </>;
}
