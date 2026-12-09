"use client";

// Client pieces of /arm: the phone in the hero (lock screen of real results, unlocks to a home screen that is
// the page's menu), the small phone that follows you down the page, the scroll-lit intro, the live clock and
// the work rail's arrows. No scroll hijacking: everything reads scroll position, nothing pins or snaps the page.
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SHOW = 4;

export type Note = { app: string; icon: string; text: string; href: string };
export type App = { label: string; href: string; glyph: keyof typeof GLYPHS };

const GLYPHS = {
  work: <path d="M5 17V11M10 17V7M15 17V9M20 17V4" />,
  clients: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  built: <path d="M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-3-1-1-3z" />,
  ai: <><circle cx="9" cy="12" r="5" /><circle cx="15" cy="12" r="5" /></>,
  about: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c1.2-3.6 3.8-5.5 7-5.5s5.8 1.9 7 5.5" /></>,
  call: <path d="M6.5 4h3l1.5 4-2 1.5a10 10 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z" />,
};

function Glyph({ name }: { name: keyof typeof GLYPHS }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {GLYPHS[name]}
    </svg>
  );
}

function useIST() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const f = (o: Intl.DateTimeFormatOptions) => (now ? new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", ...o }).format(now) : "");
  return { time: f({ hour: "2-digit", minute: "2-digit", hour12: false }), day: f({ weekday: "long", day: "numeric", month: "long" }) };
}

export function Clock() {
  const { time } = useIST();
  return <span suppressHydrationWarning>{time || "--:--"} in Noida</span>;
}

/** The hero phone. Notifications land one at a time; a tap unlocks it to the home screen, the menu. */
export function Phone({ notes, apps }: { notes: Note[]; apps: App[] }) {
  const { time, day } = useIST();
  const [shown, setShown] = useState(0);
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setShown(SHOW); return; }
    // One new result every 1.1 s until the screen is full, then one every 3 s, round and round.
    let i = 0, t: ReturnType<typeof setTimeout>;
    const tick = () => { i += 1; setShown(i); t = setTimeout(tick, i < SHOW ? 1100 : 3000); };
    t = setTimeout(tick, 600);
    return () => clearTimeout(t);
  }, [notes.length]);

  // The phone leans toward the pointer, a few degrees at most.
  useEffect(() => {
    const el = wrap.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)").matches) return;
    let raf = 0;
    const move = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
        el.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 10}deg)`;
      });
    };
    addEventListener("pointermove", move, { passive: true });
    return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);

  // The newest four, newest on top; a note's key is its arrival number so a repeat animates in again.
  const list = Array.from({ length: Math.min(shown, SHOW) }, (_, k) => shown - 1 - k).map((n) => ({ n, ...notes[n % notes.length] }));
  return (
    <div className="ar-phone-stage">
      <div className="ar-phone" ref={wrap}>
        <div className="ar-screen">
          <div className="ar-status"><span suppressHydrationWarning>{time}</span><span>Karan&apos;s phone</span></div>
          {!open ? (
            <div className="ar-lock">
              <p className="ar-lock-day" suppressHydrationWarning>{day}</p>
              <p className="ar-lock-time" suppressHydrationWarning>{time || "09:41"}</p>
              <ul className="ar-notes" aria-live="polite">
                {list.map((n) => (
                  <li key={n.n}>
                    <a href={n.href} className="ar-note">
                      <span className="ar-note-icon"><Image src={n.icon} alt="" width={28} height={28} sizes="28px" quality={85} /></span>
                      <span className="ar-note-body"><strong>{n.app}</strong><span>{n.text}</span></span>
                      <em>now</em>
                    </a>
                  </li>
                ))}
              </ul>
              <button type="button" className="ar-unlock" onClick={() => setOpen(true)}>Tap to open the menu</button>
            </div>
          ) : (
            <div className="ar-home">
              <nav aria-label="Phone menu" className="ar-apps">
                {apps.map((a) => (
                  <a key={a.label} href={a.href} className="ar-app"><span><Glyph name={a.glyph} /></span>{a.label}</a>
                ))}
              </nav>
              <button type="button" className="ar-unlock" onClick={() => setOpen(false)}>Back to the lock screen</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** A small phone that follows you once the hero is gone; it opens the same menu. */
export function Dock({ apps }: { apps: App[] }) {
  const [on, setOn] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("ar-hero");
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => { setOn(!e.isIntersecting); if (e.isIntersecting) setOpen(false); }, { threshold: 0.05 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);
  return (
    <div className={`ar-dock${on ? " is-on" : ""}${open ? " is-open" : ""}`}>
      {open && (
        <nav aria-label="Menu" className="ar-dock-menu">
          {apps.map((a) => <a key={a.label} href={a.href} onClick={() => setOpen(false)}><Glyph name={a.glyph} />{a.label}</a>)}
        </nav>
      )}
      <button type="button" className="ar-dock-btn" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} tabIndex={on ? 0 : -1}>
        <span className="ar-dock-screen" /><span className="ar-dock-label">{open ? "Close" : "Menu"}</span>
      </button>
    </div>
  );
}

/** Words light up as the paragraph moves up through the screen. Reads scroll position only. */
export function LitText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = [...el.querySelectorAll<HTMLSpanElement>("span")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { words.forEach((w) => (w.style.opacity = "1")); return; }
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // 0 when the paragraph top reaches 85% of the screen, 1 when its bottom reaches 55%.
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height + innerHeight * 0.3)));
      const lit = p * words.length;
      words.forEach((w, i) => { w.style.opacity = String(0.2 + 0.8 * Math.min(1, Math.max(0, lit - i))); });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
    paint();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, []);
  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((w, i) => <span key={i}>{w} </span>)}
    </p>
  );
}

/** Arrow buttons for a horizontal rail; the rail itself scrolls natively (touch, trackpad, shift-wheel). */
export function RailArrows({ target }: { target: string }) {
  const go = (dir: number) => {
    const rail = document.getElementById(target);
    if (rail) rail.scrollBy({ left: dir * Math.min(rail.clientWidth * 0.8, 720), behavior: "smooth" });
  };
  return (
    <div className="ar-arrows">
      <button type="button" onClick={() => go(-1)} aria-label="Previous">&larr;</button>
      <button type="button" onClick={() => go(1)} aria-label="Next">&rarr;</button>
    </div>
  );
}
