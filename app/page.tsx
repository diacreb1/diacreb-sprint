const FAQS = [
  {
    q: "What kind of AI systems can you build?",
    a: "Chatbots for lead gen or support, internal AI copilots, RAG search over your docs, voice agents, workflow automations, custom dashboards with AI insights, GPT-powered form filling — basically anything where an LLM touches your data. If you can describe the use case, I can scope it.",
  },
  {
    q: "Do I need to know anything about AI or coding?",
    a: "No. You show up with the use case and 90 minutes a day. I handle the stack, the integrations, the debugging. By the end you'll understand what was built and how to maintain it (I make sure of that with the SOPs).",
  },
  {
    q: "What if my use case is too complex for 7 days?",
    a: "I'll tell you in the application call. Sometimes the right answer is a phased build or a fractional engagement. I'm not going to take your $5K and underdeliver. If we can't realistically ship in 7 days, I'll refund you before we start.",
  },
  {
    q: "Why $5,000?",
    a: "Because this is 1 week of my time, live, plus 30 days of Slack support, plus all the deliverables. That's not $5K for a chatbot — that's $5K for an AI system that ships. If a freelancer on Upwork can do it for $500, you don't need me.",
  },
  {
    q: "What if I don't have a clear use case yet?",
    a: "Apply anyway. On the call we'll pressure-test your idea together. If I can't find a shippable angle, I'll point you to cheaper resources. No pressure.",
  },
  {
    q: "Do you offer refunds?",
    a: "Full refund up to 24 hours before Day 1. After Day 1 starts, prorated refund for undelivered work.",
  },
];

export default function Page() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold">
              D
            </span>
            <span className="font-bold text-lg">DiacreB</span>
          </a>
          <a
            href="#apply"
            className="bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Apply Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/30 via-slate-950 to-indigo-900/20" />
        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/30 rounded-full px-4 py-1.5 text-sm text-violet-300 mb-8">
            <span className="w-2 h-2 bg-violet-400 rounded-full animate-pulse" />
            1 spot opening this week
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
            Stop Talking About AI.
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              Ship It in 7 Days.
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            A done-with-you sprint where I personally build one high-impact AI
            workflow, chatbot, or automation for your business — in seven days
            flat. You show up, I bring it home.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <a
              href="#apply"
              className="bg-violet-600 hover:bg-violet-500 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-2xl shadow-violet-500/30 transition"
            >
              Apply for This Week's Sprint →
            </a>
            <a
              href="#how"
              className="text-slate-300 hover:text-white font-medium px-6 py-4 transition"
            >
              See how it works ↓
            </a>
          </div>
          <div className="inline-flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-xl px-6 py-3">
            <span className="text-3xl font-extrabold">$5,000</span>
            <span className="text-sm text-slate-400 text-left">
              flat fee<br />
              7-day delivery
            </span>
          </div>
        </div>
      </section>

      {/* TRUST BAR */}
      <section className="border-y border-slate-800 bg-slate-900/40 py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-violet-400">200+</div>
            <div className="text-sm text-slate-400">People Trained</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-violet-400">30+</div>
            <div className="text-sm text-slate-400">Businesses Scaled</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-violet-400">1</div>
            <div className="text-sm text-slate-400">Published Book</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-violet-400">7</div>
            <div className="text-sm text-slate-400">Days, Not Months</div>
          </div>
        </div>
      </section>

      {/* IS THIS FOR YOU */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            This is for you if...
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg">
            You're a founder or operator who needs AI in production — not a slide deck.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "You run a service business doing $50K+/month but your team is drowning in repetitive admin work",
              "You've bought ChatGPT Team and tried Zapier — but it's duct tape, not a system",
              "You want a real AI workflow (chatbot, agent, automation, dashboard) live in 7 days — not a 6-month agency retainer",
              "You have a specific use case in mind (lead gen bot, customer support AI, internal copilot, RAG search, voice agent)",
              "You're tired of 'AI strategy' decks from consultants who've never shipped anything",
              "You can dedicate 90 minutes a day for 7 days to work with me directly",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-5"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-violet-500/20 text-violet-400 flex items-center justify-center text-sm font-bold mt-0.5">
                  ✓
                </div>
                <p className="text-slate-200">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 mt-10 italic">
            If you need a 6-month digital transformation, hire McKinsey. If you
            need AI shipping next Friday, keep reading.
          </p>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            What you walk away with
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg">
            Real artifacts. Not a Notion doc with "AI Strategy."
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "1 working AI system",
                desc: "A chatbot, automation, RAG search, voice agent, or dashboard — built on your real data, integrated with your real tools, deployed to production.",
              },
              {
                title: "Standard Operating Procedures",
                desc: "Plain-English SOPs your team can follow to use, edit, and extend the system without me. Includes prompts, edge cases, and escalation rules.",
              },
              {
                title: "Loom walkthrough library",
                desc: "5–8 short video walkthroughs showing exactly how the system works, how to modify it, and how to train your team on it.",
              },
              {
                title: "30 days of Slack support",
                desc: "After handoff, you get 30 days of async Slack access to me for tweaks, bugs, and 'wait how do I add a new doc' questions.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-3 text-violet-300">
                  {item.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            The 7-day arc
          </h2>
          <p className="text-slate-400 text-center mb-16 text-lg">
            90 minutes a day, live with me. By Friday, you ship.
          </p>
          <div className="space-y-6">
            {[
              {
                day: "Day 1",
                title: "Discovery & Architecture",
                desc: "We map your exact use case, choose the stack, design the data flow. You leave with a clear blueprint.",
              },
              {
                day: "Day 2",
                title: "Data & Foundation",
                desc: "We connect your real data sources, set up the database, prep the AI pipeline. You'll see the skeleton working.",
              },
              {
                day: "Day 3",
                title: "Core Build",
                desc: "I build the main system. You watch, ask questions, give feedback live.",
              },
              {
                day: "Day 4",
                title: "Integrations",
                desc: "We hook it into your Slack, CRM, website, or wherever your team lives.",
              },
              {
                day: "Day 5",
                title: "Testing & Edge Cases",
                desc: "You bring your weird edge cases. We make it not break. Real users test it.",
              },
              {
                day: "Day 6",
                title: "Polish & Documentation",
                desc: "I record the Loom walkthroughs, write the SOPs, and clean everything up.",
              },
              {
                day: "Day 7",
                title: "Handoff & Launch",
                desc: "Final walkthrough with your team, system goes live, Slack support begins.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-6 bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-violet-500/40 transition"
              >
                <div className="flex-shrink-0 w-20 text-center">
                  <div className="text-xs uppercase tracking-wider text-violet-400 font-bold">
                    {step.day}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">{step.title}</h3>
                  <p className="text-slate-400">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY DIACRE */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Why trust me with this
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg max-w-2xl mx-auto">
            I'm not a consultant. I'm an operator who's trained 200+ people and
            scaled 30+ businesses. I host the "Mastering AI for Business"
            podcast. I have a published book. And I ship code.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                stat: "Certified GrowthWheel Advisor",
                desc: "Business strategy rigor",
              },
              {
                stat: "CAPM Certified",
                desc: "Project management discipline",
              },
              {
                stat: "Podcaster & Author",
                desc: "Mastering AI for Business",
              },
            ].map((cred, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-center"
              >
                <div className="font-bold text-violet-300 mb-2">{cred.stat}</div>
                <div className="text-sm text-slate-400">{cred.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-gradient-to-br from-violet-900/30 to-indigo-900/20 border border-violet-500/20 rounded-2xl p-10">
            <div className="text-5xl text-violet-400 mb-4">"</div>
            <p className="text-xl text-slate-200 leading-relaxed mb-6">
              Today, we witnessed something truly special! Diacre led an
              impromptu session on the Business Growth Wheel — and it was nothing
              short of phenomenal. Not only did he break it down in a clear and
              powerful way, but he also provided an additional tool that all of
              us can now use to support our business growth strategies. The
              energy, the insights, the generosity — it was everything we hope
              for in this community and more.
            </p>
            <div>
              <div className="font-bold">Candace Lauren</div>
              <div className="text-sm text-slate-400">BEBC</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Common questions
          </h2>
          <div className="space-y-6">
            {FAQS.map((item, i) => (
              <details
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 group"
              >
                <summary className="cursor-pointer font-bold text-lg flex justify-between items-center">
                  {item.q}
                  <span className="text-violet-400 group-open:rotate-45 transition-transform text-2xl leading-none">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-slate-300 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="apply" className="py-24">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            One spot. This week.
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Applications take 90 seconds. If we're a fit, I'll book a 30-min
            discovery call within 24 hours.
          </p>
          <a
            href="https://calendly.com/diacre/ai-sprint"
            className="inline-block bg-violet-600 hover:bg-violet-500 text-white font-bold px-10 py-5 rounded-xl text-xl shadow-2xl shadow-violet-500/40 transition"
          >
            Apply for the Sprint →
          </a>
          <p className="text-slate-500 mt-6 text-sm">
            Questions? DM me on LinkedIn or email{" "}
            <a
              href="mailto:diacre@kaiyakreatives.com"
              className="text-violet-400 hover:underline"
            >
              diacre@kaiyakreatives.com
            </a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center font-bold text-sm">
              D
            </span>
            <span className="font-bold">DiacreB</span>
            <span className="text-slate-500 text-sm">
              · Helping Leaders Unlock Their Next Level
            </span>
          </div>
          <div className="text-slate-500 text-sm">
            © {new Date().getFullYear()} DiacreB. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}