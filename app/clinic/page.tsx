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

const BOOKING_URL =
  "https://calendly.com/diacre/ai-sprint?utm_source=clinic_page&utm_medium=website&utm_campaign=clinic_ai_sprint";

function SlideNumber({ n }: { n: number }) {
  return (
    <div className="absolute top-6 right-6 text-sm font-mono text-slate-600">
      {String(n).padStart(2, "0")} / 09
    </div>
  );
}

export default function ClinicPage() {
  return (
    <main className="bg-slate-950 text-white">
      {/* Persistent booking button — visible on every slide */}
      <a
        href={BOOKING_URL}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-teal-600 hover:bg-teal-500 text-white font-bold px-8 py-3.5 rounded-full text-base shadow-2xl shadow-teal-500/40 transition whitespace-nowrap"
      >
        Book a call →
      </a>

      <div className="h-[100svh] overflow-y-auto snap-y snap-mandatory">
        {/* SLIDE 1 — HOOK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-teal-900/30 via-slate-950 to-emerald-900/20" />
          <SlideNumber n={1} />
          <div className="relative max-w-3xl mx-auto px-6 text-center pb-20">
            <div className="flex items-center justify-center gap-2 mb-8">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center font-bold">
                D
              </span>
              <span className="font-bold text-lg">DiacreB</span>
              <span className="text-sm text-slate-400 border-l border-slate-700 pl-2 ml-1">
                for Clinics
              </span>
            </div>
            <div className="inline-flex items-center gap-2 bg-teal-500/10 border border-teal-500/30 rounded-full px-4 py-1.5 text-sm text-teal-300 mb-8">
              <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse" />
              One clinic per week — 1 spot opening now
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-6">
              Your Front Desk Is{" "}
              <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                Leaking Patients.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8">
              One working AI system for your clinic — built with you
              personally, live in 7 days.
            </p>
            <div className="inline-flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-xl px-6 py-3">
              <span className="text-3xl font-extrabold">$5,000</span>
              <span className="text-sm text-slate-400 text-left">
                flat fee
                <br />
                7-day delivery
              </span>
            </div>
            <div className="mt-10 text-slate-500 text-sm animate-bounce">
              scroll ↓
            </div>
          </div>
        </section>

        {/* SLIDE 2 — THE LEAKS */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={2} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              Sound like your clinic?
            </h2>
            <div className="space-y-4">
              {[
                "The phone rings while your front desk is busy — that caller books with the clinic down the street",
                "No-shows punch holes in the schedule, and nobody has time to chase reactivations",
                "Website and email inquiries sit for hours before anyone replies",
                "Happy patients never leave reviews; the one unhappy one always does",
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
            <p className="text-center text-slate-500 mt-8 italic">
              These are operations problems — not &quot;hire another
              admin&quot; problems.
            </p>
          </div>
        </section>

        {/* SLIDE 3 — THE OFFER */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={3} />
          <div className="max-w-2xl mx-auto px-6 text-center pb-20">
            <div className="text-teal-400 font-bold uppercase tracking-wider text-sm mb-4">
              The Clinic AI Sprint
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              One sprint. One system.
              <br />
              Live by Day 7.
            </h2>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              A done-with-you week where I personally build one working AI
              system for your clinic — on your real tools, tested by your own
              front desk. You run the clinic, I bring the system. Scope
              discipline is the product.
            </p>
          </div>
        </section>

        {/* SLIDE 4 — PICK YOUR SYSTEM */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={4} />
          <div className="max-w-3xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              Pick one system. I build it with you.
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  title: "Patient Intake & Triage Assistant",
                  desc: "Answers questions and books consults 24/7, in your clinic's voice",
                },
                {
                  title: "No-Show Reduction & Reactivation",
                  desc: "Reminders + consent-first follow-up that refills your schedule",
                },
                {
                  title: "Review & Reputation Engine",
                  desc: "Asks happy patients for reviews at the right moment",
                },
                {
                  title: "Front-Desk Voice Agent",
                  desc: "Answers when your team can't — no more voicemail",
                },
                {
                  title: "Staff Recruitment Pipeline",
                  desc: "Automated screening and scheduling for hiring",
                },
                {
                  title: "Clinic Ops Dashboard",
                  desc: "Inquiries, bookings, and no-shows on one screen",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-5"
                >
                  <h3 className="font-bold text-teal-300 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 5 — THE WEEK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={5} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
              The 7-day arc
            </h2>
            <p className="text-slate-400 text-center mb-10">
              ~90 minutes a day with me, around your patient schedule.
            </p>
            <div className="space-y-5">
              {[
                {
                  day: "Day 1",
                  title: "Blueprint",
                  desc: "We map where patients leak out, pick the one system, and design how it fits your workflow.",
                },
                {
                  day: "Days 2–5",
                  title: "Build & test",
                  desc: "I build on your real tools while you watch and shape it. Your front desk stress-tests it — with test data, never live patient records.",
                },
                {
                  day: "Days 6–7",
                  title: "Handoff & launch",
                  desc: "SOPs, video walkthroughs, final team walkthrough — then it goes live and your 30 days of support begins.",
                },
              ].map((step, i) => (
                <div
                  key={i}
                  className="flex items-start gap-5 bg-slate-950 border border-slate-800 rounded-xl p-6"
                >
                  <div className="flex-shrink-0 w-20 text-xs uppercase tracking-wider text-teal-400 font-bold mt-1">
                    {step.day}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold mb-1">{step.title}</h3>
                    <p className="text-slate-400 text-sm">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 6 — PROOF */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={6} />
          <div className="max-w-3xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
              Built for clinics before
            </h2>
            <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">
              Healthcare and wellness is where most of my delivered client work
              already lives.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  stat: "Remote therapy platform",
                  desc: "Three separate engagements — the client came back twice",
                },
                {
                  stat: "Saskatchewan TMS clinic",
                  desc: "Marketing and follow-up automation on GoHighLevel + n8n",
                },
                {
                  stat: "Counselling & wellness practices",
                  desc: "Growth blueprints and a staff recruitment pipeline",
                },
              ].map((cred, i) => (
                <div
                  key={i}
                  className="bg-slate-950 border border-slate-800 rounded-xl p-6 text-center"
                >
                  <div className="font-bold text-teal-300 mb-2">
                    {cred.stat}
                  </div>
                  <div className="text-sm text-slate-400">{cred.desc}</div>
                </div>
              ))}
            </div>
            <p className="text-center text-slate-500 mt-8 text-sm italic">
              Client names shared on the discovery call, with their permission.
            </p>
          </div>
        </section>

        {/* SLIDE 7 — WHAT YOU GET */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={7} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              What you walk away with
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "1 working AI system",
                  desc: "Built on your real tools, deployed and live in your clinic",
                },
                {
                  title: "Plain-English SOPs",
                  desc: "Your front desk can run, edit, and extend it without me",
                },
                {
                  title: "Video walkthrough library",
                  desc: "How it works, how to modify it, how to train new staff",
                },
                {
                  title: "30 days of support",
                  desc: "Async access to me for tweaks, fixes, and questions",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 bg-slate-950 border border-slate-800 rounded-xl p-5"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-teal-500/20 text-teal-400 flex items-center justify-center text-sm font-bold mt-0.5">
                    ✓
                  </div>
                  <div>
                    <h3 className="font-bold text-teal-300">{item.title}</h3>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SLIDE 8 — PRICE, GUARANTEE, PRIVACY */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={8} />
          <div className="max-w-2xl mx-auto px-6 text-center pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              Simple terms
            </h2>
            <div className="inline-flex items-center gap-3 bg-slate-900/80 border border-slate-800 rounded-xl px-8 py-4 mb-8">
              <span className="text-4xl font-extrabold">$5,000</span>
              <span className="text-sm text-slate-400 text-left">
                flat fee — everything
                <br />
                above included
              </span>
            </div>
            <div className="space-y-4 text-left">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                <h3 className="font-bold text-teal-300 mb-1">
                  Straightforward refunds
                </h3>
                <p className="text-slate-400 text-sm">
                  Full refund up to 24 hours before Day 1. Prorated after that.
                  And if I don&apos;t think your use case ships in 7 days,
                  I&apos;ll tell you on the call — before you pay.
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                <h3 className="font-bold text-teal-300 mb-1">
                  Built privacy-first
                </h3>
                <p className="text-slate-400 text-sm">
                  This improves your practice operations — it is not medical
                  care and makes no clinical claims. Automations are built with
                  consent requirements (CASL) in mind, data flows designed with
                  Canadian privacy legislation awareness, and testing uses test
                  data, never live patient records.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SLIDE 9 — BOOK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-gradient-to-br from-teal-900/30 via-slate-950 to-emerald-900/20">
          <SlideNumber n={9} />
          <div className="max-w-2xl mx-auto px-6 text-center pb-24">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              One clinic. This week.
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10">
              A 20-minute call. I&apos;ll tell you honestly if a sprint
              isn&apos;t the right move for your clinic.
            </p>
            <a
              href={BOOKING_URL}
              className="inline-block bg-teal-600 hover:bg-teal-500 text-white font-bold px-10 py-5 rounded-xl text-xl shadow-2xl shadow-teal-500/40 transition"
            >
              Book Your Discovery Call →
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
            <p className="text-slate-600 mt-10 text-xs">
              © {new Date().getFullYear()} DiacreB · Helping Leaders Unlock
              Their Next Level
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
