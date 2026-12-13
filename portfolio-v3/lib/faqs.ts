export type Faq = { q: string; a: string };

// First person, shown on the home page. Every answer traces to facts.md or to
// Karan's own published words (v2 copy: "open to select projects", "within 24 hours").
export const homeFaqs: Faq[] = [
  {
    q: "What do you work on?",
    a: "I build content and the growth engines behind it for early stage brands and busy founders: the plan, the posts and videos, launches, community programs, sites and the report on the number we agreed. Clients so far include a Physical AI platform, AI and crypto apps, restaurants, a podcast, home brands, sports media and founders.",
  },
  {
    q: "Do you take projects or part-time work?",
    a: "Both. Right now I work with Cyberwave, The Culturegram and Bones & Burgers. Before that I was on the team at FanTV AI and at Crowwd Labs. I work from Noida, India, on IST.",
  },
  {
    q: "Where do the numbers come from?",
    a: "My own analytics screenshots and public pages like DefiLlama and Product Hunt. Each case page shows the screenshot and the dates it covers where I have them; Opaque Studio is the one case without a screenshot.",
  },
  {
    q: "How do you use AI?",
    a: "For the legwork: research, first drafts, edits, the sites and tools I build with Claude Code, and pulling the numbers. Strategy, client calls and the final version of anything with your name on it stay with me.",
  },
  {
    q: "What does it cost?",
    a: "It depends on scope. We agree the price after the 30-minute call, once we know what the work is.",
  },
  {
    q: "What happens after I book?",
    a: "Calendly sends you an invite, and we talk for 30 minutes about the product and who should be using it.",
  },
];

// Third person, for JSON-LD only (answer engines quote it out of context).
export const faqs: Faq[] = [
  {
    q: "What does Karan Sud do?",
    a: "Karan Sud is a growth and content marketer for brands and founders. He builds content systems, KOL and community programs, and launch campaigns, and he builds his own marketing software.",
  },
  {
    q: "What results has Karan Sud driven?",
    a: "He took FanTV AI's X account from 70K to 297.7K followers in 11 months, helped Defx reach $1.5B in cumulative perp volume (public on DefiLlama), and launched Fere AI to #2 Product of the Day on Product Hunt.",
  },
  {
    q: "How do you work with Karan Sud?",
    a: "He takes on new client projects and some part-time work. Book a 30-minute call at calendly.com/contactkaransud/30min or email contactkaransud@gmail.com.",
  },
];
