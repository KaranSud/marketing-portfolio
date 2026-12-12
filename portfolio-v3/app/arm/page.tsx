import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Hanken_Grotesk } from "next/font/google";
import BookButton from "@/components/BookButton";
import { Clock, Dock, LitText, Phone, RailArrows, type App, type Note } from "@/components/arm/ArmClient";
import { getCase } from "@/lib/caseStudies";
import { creatives } from "@/lib/creatives";
import { posts } from "@/lib/posts";
import { imageSize } from "@/lib/imageSize";
import "./arm.css";

// /arm: a second take on the home page, positioned as a builder of content and growth engines. Copy and sources:
// tasks/v3/arm/COPY.md. Every number comes from lib/caseStudies.ts. Not indexed until Karan approves it.
const sans = Hanken_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--ar-sans" });

export const metadata: Metadata = {
  title: "Karan Sud, content and growth engines for early stage brands and busy founders",
  description: "I build the content and the engines that grow it, for early stage brands and busy founders: strategy, content, campaigns, sites and funnels.",
  robots: { index: false, follow: false },
};

// Four strongest outcomes, best on top once the screen settles: users, sign-ups and audience growth. Small-budget ad results stay off the phone
// (Karan, 9 Dec 2026). Every line is in lib/caseStudies.ts.
const NOTES: Note[] = [
  { app: "Fere AI", icon: "/Logos/fereai.jpg", text: "12K+ sign-ups with zero paid budget. 7K+ monthly active traders.", href: "/work/fere" },
  { app: "Cyberwave", icon: "/Logos/Cyberwave-monogram.png", text: "Sign-ups went from 138 in October to 1,018 in November.", href: "/work/cyberwave" },
  { app: "FanTV AI", icon: "/Logos/FanTV-AI.jpg", text: "297.7K followers on X, up from 70K. 150K+ in the community.", href: "/work/fantv" },
  { app: "Tony Roma's", icon: "/Logos/Tony-Romas.jpg", text: "678.5K organic Facebook views in eight months.", href: "/work/tony" },
];

const APPS: App[] = [
  { label: "Work", href: "#work", glyph: "work" },
  { label: "Clients", href: "#clients", glyph: "clients" },
  { label: "Built", href: "#built", glyph: "built" },
  { label: "AI", href: "#ai", glyph: "ai" },
  { label: "About", href: "#about", glyph: "about" },
  { label: "Call", href: "#call", glyph: "call" },
];

const INTRO =
  "Hi, I'm Karan. I studied mechanical engineering and ended up running marketing for other people's companies, which turned out to be the same job: find what's broken and prove the fix worked. For five years I've done that for AI apps, restaurants, founders and a robotics platform. Today I build content and growth engines for early stage brands and busy founders. You give me the number. I do the work and report back on it.";

const NOW = [
  { key: "cyberwave", name: "Cyberwave", line: "Marketing and growth for a Physical AI platform since June. We give hackathon builders product credits to spend on the platform. November brought 1,018 sign-ups." },
  { key: "culturegram", name: "The Culturegram", line: "A Singapore media brand. I built the website and launched Season 2 of the podcast." },
  { key: "bones", name: "Bones & Burgers", line: "Organic social for a burger brand. The top reel did 104K views with no ad spend." },
];

const WORK = ["cyberwave", "fere", "fantv", "prashan", "tony", "mohaimina", "novaswap", "defx", "culturegram", "bones", "potters", "opaque", "sportsrush", "bima"];
const COVER: Record<string, string> = { culturegram: "/Results/Culturegram/after-poster.jpg" };

function cover(key: string) {
  return COVER[key] ?? creatives[key]?.[0]?.src ?? posts[key]?.find((p) => p.src)?.src ?? getCase(key)?.screenshots[0]?.src;
}

const BUILT = [
  { name: "Account research engine", href: "https://account-research-five.vercel.app", line: "I stopped paying for lead data that was confidently wrong. This finds the right person at a company and tells me why they'd care." },
  { name: "SlouchGuard", href: "https://slouchguard-site.vercel.app", line: "A Mac app that reads the motion sensor in your AirPods and nudges you when you slouch. The first working version took a day." },
  { name: "slopscore", href: "https://myslopscore.vercel.app", line: "Paste a LinkedIn post and it gets marked like an exam paper, every AI tell underlined in red." },
  { name: "This site", href: "#about", line: "Written by me, built with Claude Code." },
];

const AI_ROWS = [
  ["Research", "Claude, Apify", "Accounts, competitors, what's working this week"],
  ["Sites and tools", "Claude Code", "This site, client landing pages, the research engine"],
  ["Motion and video", "HyperFrames, Remotion", "Launch films and explainers"],
  ["Numbers", "PostHog, Meta and X analytics", "The weekly report"],
  ["Never for", "Strategy, client calls, the final word on anything we post", "Always me"],
];

const SERVICES = [
  { title: "Marketing, run end to end", proof: "Cyberwave: sign-ups from 138 in October to 1,018 in November" },
  { title: "Growth campaigns and launches", proof: "Fere AI: #2 Product of the Day on Product Hunt" },
  { title: "Content and social", proof: "FanTV AI: 70K to 297.7K followers on X" },
  { title: "Founder and CEO brands", proof: "Prashan Agarwal: 12K to over 90K followers on X" },
  { title: "Podcasts and video", proof: "The Culturegram: Season 2 with OpenAI's first employee in Asia" },
  { title: "Paid acquisition", proof: "Opaque Studio: 4X ROAS on ₹3L a month" },
  { title: "Websites, email and tools", proof: "Cyberwave's Builders emails, The Culturegram's site" },
];

const LOGOS: [string, string, string][] = [
  ["Cyberwave", "/Logos/Cyberwave.png", "cyberwave"], ["FanTV AI", "/Logos/FanTV-AI.jpg", "fantv"], ["Fere AI", "/Logos/fereai.jpg", "fere"],
  ["Novaswap", "/Logos/Novaswap.jpg", "novaswap"], ["Defx", "/Logos/defx-logomark.png", "defx"], ["BimaBTC", "/Logos/Bima-BTC.jpg", "bima"],
  ["Tony Roma's", "/Logos/Tony-Romas.jpg", "tony"], ["Bones & Burgers", "/Logos/bones-and-burgers.jpg", "bones"], ["Potters' Hub", "/Logos/Potters-Hub.jpg", "potters"],
  ["Opaque Studio", "/Logos/Opaque-Studio.png", "opaque"], ["The SportsRush", "/Logos/sportsrush.jpg", "sportsrush"], ["The Culturegram", "/Logos/Culturegram.png", "culturegram"],
];

const EXPERIENCE = [
  ["Cyberwave", "Marketing and growth", "Jun 2026 to now"],
  ["The Culturegram", "Social and content strategy", "Jun 2026 to now"],
  ["Crowwd Labs", "Senior content manager for Fere AI, Novaswap, Defx and BimaBTC", "Sep 2025 to May 2026"],
  ["Freelance", "Tony Roma's, its CEO Mohaimina Haque, and Bones & Burgers", "2025 to now"],
  ["FanTV AI", "Social media marketing manager", "Oct 2024 to Aug 2025"],
  ["Potters' Hub", "Freelance digital strategy", "Jan 2025 to May 2025"],
  ["The SportsRush", "Instagram content", "Jun 2024 to Sep 2024"],
  ["Mach1 Digital", "Performance and social for Opaque Studio", "Mar 2024 to May 2024"],
  ["AKTU", "B.Tech, mechanical engineering", ""],
];

const SOCIALS = [
  ["LinkedIn", "https://www.linkedin.com/in/karansud-marketing"],
  ["X", "https://x.com/KaranSudSocial"],
  ["Instagram", "https://www.instagram.com/karansudsmm"],
];

export default function ArmPage() {
  return (
    <div className={`ar ${sans.variable}`}>
      <header className="ar-top">
        <Link href="/arm" className="ar-top-name">Karan Sud</Link>
        <div className="ar-top-right">
          <Clock />
          <span className="ar-open">Open to new work</span>
        </div>
      </header>

      <main id="main">
        <section id="ar-hero" className="ar-hero" aria-labelledby="ar-title">
          <p className="ar-ghost" aria-hidden="true">Karan Sud</p>
          <Phone notes={NOTES} apps={APPS} />
          <div className="ar-hero-left">
            <Image src="/karan.jpg" alt="Karan Sud" width={400} height={400} sizes="140px" quality={85} priority />
            <div>
              <blockquote className="ar-quote">
                <p>&ldquo;To create is to live twice.&rdquo;</p>
                <cite>Albert Camus</cite>
              </blockquote>
              <p>Engineer turned marketer, based in Noida.</p>
            </div>
          </div>
          <div className="ar-hero-right">
            <h1 id="ar-title">I build the content and the engines that grow it</h1>
            <p>For early stage brands and busy founders, from the first post to paying customers.</p>
          </div>
        </section>

        <section id="about" className="ar-intro">
          <div className="ar-intro-photo">
            <Image src="/karan.jpg" alt="" width={400} height={400} sizes="(max-width: 760px) 60vw, 30vw" quality={85} />
          </div>
          <LitText className="ar-intro-text" text={INTRO} />
        </section>

        <section className="ar-sec" aria-labelledby="ar-now">
          <h2 id="ar-now" className="ar-label">Right now</h2>
          <ul className="ar-now">
            {NOW.map((n) => (
              <li key={n.key}>
                <Link href={`/work/${n.key}`}><strong>{n.name}</strong><span>{n.line}</span><em>Read the case</em></Link>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="ar-sec ar-sec-wide" aria-labelledby="ar-work">
          <div className="ar-rail-head">
            <h2 id="ar-work" className="ar-label">Work <sup>{WORK.length}</sup></h2>
            <RailArrows target="ar-rail" />
          </div>
          <ul id="ar-rail" className="ar-rail">
            {WORK.map((k) => {
              const c = getCase(k)!;
              const src = cover(k);
              const s = c.stats[0];
              // Each card takes its image's own shape, so a post is never cropped (Karan, 9 Dec 2026).
              const d = src ? imageSize(src) : { width: 4, height: 5 };
              return (
                <li key={k} style={{ "--ar": (d.width / d.height).toFixed(3) } as React.CSSProperties}>
                  <Link href={`/work/${k}`} className="ar-card">
                    <span className="ar-card-img">{src && <Image src={src} alt={c.title + ", a post from the work"} fill sizes="(max-width: 760px) 86vw, 640px" quality={85} />}</span>
                    <span className="ar-card-kind">{c.kind}</span>
                    <strong>{c.title}</strong>
                    {s ? <span className="ar-card-stat"><b>{s.val}</b> {s.label}</span> : k === "culturegram" && <span className="ar-card-stat">Season 2 premiere, with OpenAI&apos;s first employee in Asia</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="built" className="ar-sec" aria-labelledby="ar-built">
          <h2 id="ar-built" className="ar-label">Built for myself, with agents</h2>
          <div className="ar-body">
            <p className="ar-lede">When a tool I need doesn&apos;t exist or costs too much, I build it with Claude Code.</p>
            <ul className="ar-built">
              {BUILT.map((b) => (
                <li key={b.name}>
                  <a href={b.href} {...(b.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}>
                    <strong>{b.name}</strong><span>{b.line}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="ai" className="ar-sec" aria-labelledby="ar-ai">
          <h2 id="ar-ai" className="ar-label">AI in my work</h2>
          <div className="ar-body">
            <p className="ar-lede">I let AI do the legwork so my hours go to the calls that need taste and a read of the room. If a post has my name or yours on it, I wrote the final version.</p>
            <table className="ar-table">
              <tbody>
                {AI_ROWS.map(([a, b, c]) => (
                  <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="ar-say" aria-labelledby="ar-say">
          <h2 id="ar-say">Tell me the number.<span>I&apos;ll handle the marketing.</span></h2>
          <p>Sign-ups, followers, revenue, a launch date. Pick one and we work back from it.</p>
        </section>

        <section className="ar-sec" aria-labelledby="ar-what">
          <h2 id="ar-what" className="ar-label">What I can run for you</h2>
          <ul className="ar-services">
            {SERVICES.map((s) => (
              <li key={s.title}><strong>{s.title}</strong><span>{s.proof}</span></li>
            ))}
          </ul>
        </section>

        <section id="clients" className="ar-sec" aria-labelledby="ar-clients">
          <h2 id="ar-clients" className="ar-label">Brands and founders <sup>14</sup></h2>
          <ul className="ar-logos">
            {LOGOS.map(([name, src, key]) => (
              <li key={name}>
                <Link href={`/work/${key}`} aria-label={name}>
                  <span><Image src={src} alt="" width={48} height={48} sizes="48px" quality={85} /></span>{name}
                </Link>
              </li>
            ))}
            <li><Link href="/work/prashan"><span className="ar-logo-text">PA</span>Prashan Agarwal</Link></li>
            <li><Link href="/work/mohaimina"><span className="ar-logo-text">MH</span>Mohaimina Haque</Link></li>
          </ul>
        </section>

        <section className="ar-sec" aria-labelledby="ar-exp">
          <h2 id="ar-exp" className="ar-label">Experience</h2>
          <ul className="ar-exp">
            {EXPERIENCE.map(([org, role, when]) => (
              <li key={org + role}><strong>{org}</strong><span>{role}</span><em>{when}</em></li>
            ))}
          </ul>
        </section>

        <section id="call" className="ar-close" aria-labelledby="ar-close">
          <h2 id="ar-close">Got a number you need to hit? Tell me about it on a call.</h2>
          <div className="ar-close-cta">
            <BookButton className="ar-btn" />
            <a href="mailto:contactkaransud@gmail.com">contactkaransud@gmail.com</a>
          </div>
          <p className="ar-reply">I reply within 24 hours.</p>
        </section>
      </main>

      <footer className="ar-foot">
        <span>Written by Karan in Noida, built with Claude Code. © 2026</span>
        <nav aria-label="Elsewhere">
          {SOCIALS.map(([l, h]) => <a key={l} href={h} target="_blank" rel="noopener">{l}</a>)}
          <Link href="/blog">Writing</Link>
        </nav>
      </footer>
      <Dock apps={APPS} />
    </div>
  );
}
