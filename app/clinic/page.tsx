import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clinic AI Sprint — One Working AI System for Your Clinic in 7 Days",
  description:
    "A done-with-you sprint for healthcare & wellness clinics. I personally build one AI system — intake bot, no-show reactivation, review engine, or voice agent — live in 7 days. $5,000 flat. One clinic per week.",
  openGraph: {
    title: "Clinic AI Sprint — Ship AI in Your Clinic in 7 Days",
    description:
      "Stop losing patients to missed calls and no-shows. One working AI system for your clinic, built with you personally in 7 days. $5,000 flat.",
    type: "website",
  },
};

export default function ClinicPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* NAV */}
      <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center font-bold">
              D
            </span>
            <span className="font-bold text-lg">DiacreB</span>
            <span className="hidden sm:inline text-sm text-slate-400 border-l border-slate-700 pl-2 ml-1">
              for Clinics
            </span>
          </a>
          <a
            href="#apply"
            className="bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
          >
            Apply Now
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-900/30 via-slate-950 to-emerald-900/20" />
        <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-24 text-center">
          <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-1.5 text-sm text-teal-300 mb-8">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
            One clinic per week — 1 spot opening now
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
            Your Front Desk Is
            <br />
            <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
              Leaking Patients.
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Missed calls. No-shows. Inquiries that never get a reply. The Clinic
            AI Sprint is a done-with-you week where I personally build one
            working AI system for your clinic — live by Day 7. You run the
            clinic, I bring the system.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <a
              href="#apply"
              className="bg-teal-600 hover:bg-teal-500 text-white font-bold px-8 py-4 rounded-xl text-lg shadow-2xl shadow-teal-500/30 transition"
            >
              Apply for This Week&apos;s Sprint →
            </a>
            <a
              href="#menu"
              className="text-slate-300 hover:text-white font-medium px-6 py-4 transition"
            >
              See what I can build ↓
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
            <div className="text-3xl font-bold text-teal-400">6+</div>
            <div className="text-sm text-slate-400">
              Healthcare &amp; Wellness Builds
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-teal-400">200+</div>
            <div className="text-sm text-slate-400">People Trained</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-teal-400">30+</div>
            <div className="text-sm text-slate-400">Businesses Scaled</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-teal-400">7</div>
            <div className="text-sm text-slate-400">Days, Not Months</div>
          </div>
        </div>
      </section>

      {/* THE LEAKS */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Sound like your clinic?
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg">
            You&apos;re an owner-operator. The care is excellent. The
            operations are bleeding.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              "The phone rings while your front desk is checking someone in — and that caller books with the clinic down the street",
              "No-shows punch holes in the schedule, and nobody has time to chase reactivations",
              "Website and email inquiries sit for hours (or days) before anyone replies",
              "Happy patients never leave reviews; the one unhappy one always does",
              "You're hiring, but screening applicants eats your evenings",
              "You've tried a generic chatbot — it embarrassed you in front of patients",
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-3 bg-slate-900/60 border border-slate-800 rounded-xl p-5"
              >
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-sm font-bold mt-0.5">
                  ✓
                </div>
                <p className="text-slate-200">{item}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 mt-10 italic">
            Every one of these is an operations problem — not a
            &quot;hire another admin&quot; problem. That&apos;s what we fix in a
            week.
          </p>
        </div>
      </section>

      {/* DELIVERABLE MENU */}
      <section id="menu" className="py-24 bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Pick one system. I build it with you.
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg">
            One sprint = one system, live in your clinic by Day 7. Scope
            discipline is the product.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "Patient Intake & Triage Assistant",
                desc: "A chatbot on your website that answers questions, collects intake details, and books consults — around the clock, in your clinic's voice, with clear escalation to a human for anything clinical.",
              },
              {
                title: "No-Show Reduction & Reactivation",
                desc: "Automated reminder sequences plus a reactivation engine that follows up with lapsed patients and fills the holes in your schedule — built consent-first.",
              },
              {
                title: "Review & Reputation Engine",
                desc: "A system that asks happy patients for reviews at the right moment, routes concerns to you privately first, and keeps your Google profile working as hard as your front desk.",
              },
              {
                title: "Front-Desk Voice Agent",
                desc: "An AI phone agent that answers when your team can't — captures the caller's need, books or routes them, and never leaves a ringing phone to voicemail.",
              },
              {
                title: "Staff Recruitment Pipeline",
                desc: "Automated screening, scheduling, and follow-up for hiring — so filling your next practitioner or admin role doesn't consume your evenings.",
              },
              {
                title: "Clinic Ops Dashboard",
                desc: "One screen showing inquiries, bookings, no-shows, and follow-ups across your tools — so you run the clinic from data, not gut feel.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-3 text-teal-300">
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
            ~90 minutes a day with me, working around your patient schedule. By
            Day 7, it&apos;s live.
          </p>
          <div className="space-y-6">
            {[
              {
                day: "Day 1",
                title: "Blueprint Call",
                desc: "We map where your clinic is leaking patients, pick the one system to build, and design exactly how it fits your workflow. You leave with a clear blueprint.",
              },
              {
                day: "Day 2",
                title: "Foundation",
                desc: "We connect your real tools — booking system, phones, forms, CRM — and set up the data flow. Privacy-conscious architecture from the first hour.",
              },
              {
                day: "Day 3",
                title: "Core Build",
                desc: "I build the main system. You and your point person watch, ask questions, and shape it live.",
              },
              {
                day: "Day 4",
                title: "Integrations",
                desc: "We wire it into where your team actually works — front desk screens, phones, email, your booking flow.",
              },
              {
                day: "Day 5",
                title: "Testing & Edge Cases",
                desc: "Your front desk brings the weird real-world cases. We make it handle them — with test data, never live patient records.",
              },
              {
                day: "Day 6",
                title: "Polish & Documentation",
                desc: "I record video walkthroughs and write plain-English SOPs so your team can run and tweak it without me.",
              },
              {
                day: "Day 7",
                title: "Handoff & Launch",
                desc: "Final walkthrough with your team, the system goes live, and your 30 days of support begins.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="flex items-start gap-6 bg-slate-900/50 border border-slate-800 rounded-xl p-6 hover:border-teal-500/40 transition"
              >
                <div className="flex-shrink-0 w-20 text-center">
                  <div className="text-xs uppercase tracking-wider text-teal-400 font-bold">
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

      {/* PROOF */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            Built for clinics before
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg max-w-2xl mx-auto">
            Healthcare and wellness isn&apos;t a niche I&apos;m trying out —
            it&apos;s where most of my delivered client work already lives.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                stat: "Remote therapy platform",
                desc: "Three separate engagements for the same client — they came back twice",
              },
              {
                stat: "Saskatchewan TMS clinic",
                desc: "Marketing and follow-up automation on GoHighLevel + n8n",
              },
              {
                stat: "Counselling & wellness practices",
                desc: "Growth blueprints and a clinic staff recruitment pipeline",
              },
            ].map((cred, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-center"
              >
                <div className="font-bold text-teal-300 mb-2">{cred.stat}</div>
                <div className="text-sm text-slate-400">{cred.desc}</div>
              </div>
            ))}
          </div>
          <p className="text-center text-slate-500 mt-8 text-sm italic">
            Client names shared on the discovery call, with their permission.
          </p>
        </div>
      </section>

      {/* WHAT YOU GET */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
            What you walk away with
          </h2>
          <p className="text-slate-400 text-center mb-12 text-lg">
            Real artifacts your team can run without me.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: "1 working AI system",
                desc: "Your chosen system from the menu — built on your real tools, tested against your real workflows, deployed and live in your clinic.",
              },
              {
                title: "Standard Operating Procedures",
                desc: "Plain-English SOPs your front desk can follow to use, edit, and extend the system. Includes escalation rules for anything that needs a human.",
              },
              {
                title: "Video walkthrough library",
                desc: "Short walkthroughs showing exactly how the system works, how to modify it, and how to train new staff on it.",
              },
              {
                title: "30 days of support",
                desc: "After handoff, 30 days of async access to me for tweaks, fixes, and “wait, how do I change the reminder timing” questions.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold mb-3 text-teal-300">
                  {item.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE STRIP */}
      <section className="py-12 bg-slate-900/50 border-y border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-slate-300">
            <span className="font-bold text-teal-300">
              Built privacy-first.
            </span>{" "}
            The Clinic AI Sprint improves your practice operations and
            marketing — it is not medical care and makes no clinical claims.
            Messaging automations are built with consent requirements (CASL) in
            mind, and patient-data flows are designed with Canadian privacy
            legislation awareness. Your clinic&apos;s privacy officer stays in
            the loop.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            Common questions
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "What about patient privacy and PHI?",
                a: "We design privacy-conscious from Day 1: testing happens with test data, never live patient records; automations are built with CASL consent mechanics; and data flows are designed with PIPEDA and provincial health-privacy legislation awareness. Your clinic remains responsible for its own compliance — I build so that your privacy officer can say yes.",
              },
              {
                q: "We tried a chatbot before and it was embarrassing.",
                a: "Generic widget chatbots fail because they're not built on your services, your policies, or your booking flow. This is a custom system built with you in the room, tested by your own front desk against your real edge cases before it ever faces a patient — with clear escalation to a human for anything it shouldn't handle.",
              },
              {
                q: "Will it work with our booking system / EHR?",
                a: "That's exactly what the application call is for. I integrate with the tools around your clinical stack — phones, website, forms, booking, CRM. I don't touch clinical decision-making or diagnosis, and if your setup genuinely can't support the system you want in 7 days, I'll tell you before you pay.",
              },
              {
                q: "We don't have IT staff.",
                a: "You don't need any. You bring a point person (you or your office manager) for ~90 minutes a day. I handle the stack, the integrations, and the debugging — and leave you SOPs and videos so the system doesn't depend on me.",
              },
              {
                q: "Why $5,000?",
                a: "It's one full week of me personally building, plus 30 days of support, plus SOPs and training videos. One system that stops even a few patients a month from leaking out of your schedule pays for itself — you can do that math with your own patient value on the call.",
              },
              {
                q: "Do you offer refunds?",
                a: "Full refund up to 24 hours before Day 1. After Day 1 starts, prorated refund for undelivered work. And if I don't think we can ship your use case in 7 days, I'll tell you on the application call and refund you before we start.",
              },
            ].map((item, i) => (
              <details
                key={i}
                className="bg-slate-950 border border-slate-800 rounded-xl p-6 group"
              >
                <summary className="cursor-pointer font-bold text-lg flex justify-between items-center">
                  {item.q}
                  <span className="text-teal-400 group-open:rotate-45 transition-transform text-2xl leading-none">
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
            One clinic. This week.
          </h2>
          <p className="text-xl text-slate-300 mb-10">
            Applications take 90 seconds. If we&apos;re a fit, I&apos;ll book a
            20-minute discovery call within 24 hours — and I&apos;ll tell you
            honestly if a sprint isn&apos;t the right move for your clinic.
          </p>
          <a
            href="https://calendly.com/diacre/ai-sprint?utm_source=clinic_page&utm_medium=website&utm_campaign=clinic_ai_sprint"
            className="inline-block bg-teal-600 hover:bg-teal-500 text-white font-bold px-10 py-5 rounded-xl text-xl shadow-2xl shadow-teal-500/40 transition"
          >
            Apply for the Clinic Sprint →
          </a>
          <p className="text-slate-500 mt-6 text-sm">
            Questions? Email{" "}
            <a
              href="mailto:diacre@kaiyakreatives.com"
              className="text-teal-400 hover:underline"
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
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center font-bold text-sm">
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
