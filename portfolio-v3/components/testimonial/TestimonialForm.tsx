"use client";

import { useEffect, useMemo, useState } from "react";

/* Private-link form: /testimonial?for=shweta. Taps become a draft the client edits and sends back themselves.
   Nothing is stored or sent to a server. The draft only says what they tapped or typed. */
type Person = { first: string; name: string; role: string; org: string; work: string[] };

const PEOPLE: Record<string, Person> = {
  mohaimina: { first: "Mohaimina", name: "Mohaimina Haque", role: "CEO, Tony Roma's", org: "Tony Roma's", work: ["my personal brand", "Tony Roma's social media", "reels and video", "content strategy"] },
  shweta: { first: "Shweta", name: "Shweta Shukla", role: "Founder, The Culturegram", org: "The Culturegram", work: ["the podcast launch", "our website and newsletter", "my LinkedIn posts", "social media", "content strategy"] },
  khushi: { first: "Khushi", name: "Khushi Sharma", role: "Cyberwave", org: "Cyberwave", work: ["social media", "our builder program", "hackathons and launches", "video", "content strategy"] },
  raj: { first: "Raj", name: "Raj Pillai", role: "Partner, NinePipe GCC", org: "NinePipe GCC", work: ["website content", "website design", "market research", "lead research"] },
};
const ANYONE: Person = { first: "", name: "", role: "", org: "", work: ["social media", "content strategy", "a launch", "website content", "video", "paid ads"] };

const LIKE: [string, string][] = [
  ["Fast", "He turns things around fast."],
  ["Easy to work with", "He's easy to work with."],
  ["Takes ownership", "I can hand him something and stop worrying about it."],
  ["Full of ideas", "He brings ideas I wouldn't have thought of."],
  ["Sharp writer", "His writing sounds like a person wrote it."],
  ["Good eye for design", "He has a good eye for design."],
  ["Takes feedback well", "He takes feedback well and gets it right on the next round."],
  ["Uses AI well", "He uses AI well, so the work is quick without feeling generic."],
];

const END: [string, string][] = [
  ["I'd work with him again", "I'd work with him again."],
  ["I'd recommend him to founders", "I'd recommend him to any founder who needs help with marketing."],
  ["Both", "I'd work with him again, and I'd recommend him to any founder who needs help with marketing."],
];

const join = (a: string[]) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]);

function Chips({ options, picked, onPick }: { options: string[]; picked: string[]; onPick: (o: string) => void }) {
  return (
    <div className="tm-chips">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={picked.includes(o)} onClick={() => onPick(o)}>
          {o[0].toUpperCase() + o.slice(1)}
        </button>
      ))}
    </div>
  );
}

export function TestimonialForm() {
  const [person, setPerson] = useState<Person>(ANYONE);
  const [work, setWork] = useState<string[]>([]);
  const [like, setLike] = useState<string[]>([]);
  const [moment, setMoment] = useState("");
  const [end, setEnd] = useState("");
  const [edited, setEdited] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [note, setNote] = useState("");
  const [canShare, setCanShare] = useState(false);

  // Reads the ?for= link and device once after load; static export has no request to read it from at build time.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const p = PEOPLE[(new URLSearchParams(location.search).get("for") ?? "").toLowerCase()] ?? ANYONE;
    setPerson(p);
    setName(p.name);
    setRole(p.role);
    setCanShare(typeof navigator.share === "function" && matchMedia("(pointer: coarse)").matches);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  const draft = useMemo(() => {
    const s: string[] = [];
    if (work.length) s.push(`Karan worked with ${person.org ? "us" : "me"} on ${join(work)}.`.replace("us on my", "me on my"));
    for (const [k, v] of LIKE) if (like.includes(k)) s.push(v);
    const m = moment.trim();
    if (m) s.push(m[0].toUpperCase() + m.slice(1) + (/[.!?]$/.test(m) ? "" : "."));
    const e = END.find(([k]) => k === end);
    if (e) s.push(e[1]);
    return s.join(" ");
  }, [work, like, moment, end, person]);

  const text = edited ?? draft;
  const ready = text.trim().length > 0 && name.trim().length > 0;
  const message = `"${text.trim()}"\n\n${[name.trim(), role.trim()].filter(Boolean).join(", ")}\n\nKaran, you can publish this with my name.`;

  const toggle = (list: string[], set: (v: string[]) => void, o: string) =>
    set(list.includes(o) ? list.filter((x) => x !== o) : [...list, o].slice(-3));

  async function send() {
    if (canShare) {
      try { await navigator.share({ text: message }); setNote("Thank you!"); return; }
      catch (e) { if ((e as Error).name === "AbortError") return; }
    }
    try { await navigator.clipboard.writeText(message); setNote("Copied. Paste it into our chat and you're done. Thank you!"); }
    catch { setNote("Your browser blocked copying. Use the email link instead."); }
  }

  return (
    <div className="tm-grid">
      <div className="tm-form">
        <h1>{person.first ? `Hi ${person.first}, a few words about working with me?` : "A few words about working with me?"}</h1>
        <p className="tm-lede">Tap what fits and it writes itself. About a minute.</p>

        <fieldset>
          <legend>What did we work on?</legend>
          <Chips options={person.work} picked={work} onPick={(o) => toggle(work, setWork, o)} />
        </fieldset>
        <fieldset>
          <legend>What was it like? <small>Up to three</small></legend>
          <Chips options={LIKE.map(([k]) => k)} picked={like} onPick={(o) => toggle(like, setLike, o)} />
        </fieldset>
        <fieldset>
          <legend><label htmlFor="tm-moment">One thing you remember</label> <small>Optional, but it makes it sound like you</small></legend>
          <input id="tm-moment" value={moment} maxLength={220} onChange={(e) => setMoment(e.target.value)} placeholder="Say it how you'd say it to a friend" />
        </fieldset>
        <fieldset>
          <legend>To finish</legend>
          <Chips options={END.map(([k]) => k)} picked={[end]} onPick={(o) => setEnd(end === o ? "" : o)} />
        </fieldset>
      </div>

      <div className="tm-out">
        <label htmlFor="tm-text" className="tm-out-label">Your testimonial <small>Change any word</small></label>
        <textarea id="tm-text" rows={8} value={text} onChange={(e) => setEdited(e.target.value)} placeholder="It appears here as you tap." />
        {edited !== null && <button type="button" className="tm-link" onClick={() => setEdited(null)}>Start again from my taps</button>}
        <div className="tm-who">
          <label>Name<input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
          <label>Role<input value={role} onChange={(e) => setRole(e.target.value)} autoComplete="organization-title" /></label>
        </div>
        <button type="button" className="tm-send" disabled={!ready} onClick={send}>{canShare ? "Send it to Karan" : "Copy to send Karan"}</button>
        <p className="tm-small">
          {ready && <><a href={`mailto:contactkaransud@gmail.com?subject=${encodeURIComponent("Testimonial")}&body=${encodeURIComponent(message)}`}>Or email it</a>. </>}
          Sending it means I can put it on my site with your name.
        </p>
        <p role="status" className="tm-note">{note}</p>
      </div>
    </div>
  );
}
