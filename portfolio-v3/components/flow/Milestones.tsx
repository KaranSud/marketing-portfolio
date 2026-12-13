"use client";

import { useEffect, useRef, useState } from "react";

// easyui "Notification Stack", ported: real milestones arrive one by one like phone
// notifications when the section enters. Every line is from facts.md.
const items = [
  // Strongest outcomes first: users, sign-ups, audience. Small-budget ad results stay out (Karan, 9 Dec 2026).
  { app: "Fere AI", when: "zero paid budget", text: "12K+ sign-ups and 7K+ monthly active traders." },
  { app: "Cyberwave", when: "PostHog", text: "Sign-ups went from 138 in October to 1,018 in November." },
  { app: "FanTV AI", when: "on X", text: "297.7K followers, up from 70K, and 150K+ people in the community." },
  { app: "Tony Roma's", when: "Facebook, 8 months", text: "678.5K organic views, and one creator reel that reached 85K accounts." },
  { app: "Prashan Agarwal", when: "on X", text: "Over 90K followers on X, up from 12K." },
  { app: "Product Hunt", when: "17 May 2026", text: "Fere AI finished #2 Product of the Day." },
];

export default function Milestones() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let t: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduce) { setShown(items.length); return; }
      t = setInterval(() => setShown((n) => { if (n + 1 >= items.length && t) clearInterval(t); return Math.min(items.length, n + 1); }), 420);
    }, { threshold: 0.35 });
    io.observe(ref.current!);
    return () => { io.disconnect(); if (t) clearInterval(t); };
  }, []);
  return (
    <div ref={ref} className="fl-notes" role="list">
      {items.map((m, i) => (
        <div key={m.app + i} role="listitem" className={`fl-note${i < shown ? " is-in" : ""}`}>
          <span className="fl-note-dot" aria-hidden="true" />
          <div>
            <p className="fl-note-top"><strong>{m.app}</strong><span>{m.when}</span></p>
            <p>{m.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
