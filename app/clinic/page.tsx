import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Clinic AI Sprint — More Booked Patients in 7 Days",
  description:
    "Your clinic is losing patients to missed calls, no-shows, and slow follow-up. In 7 days I find the leak and fix it — done for you, $5,000 flat. One clinic per week.",
  openGraph: {
    title: "Clinic AI Sprint — More Booked Patients in 7 Days",
    description:
      "Stop losing patients to missed calls and no-shows. The leak gets fixed in 7 days, done for you. $5,000 flat.",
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
              In 7 days, I plug the leak — so missed calls, no-shows, and
              ignored inquiries turn back into booked patients. Done for you.
              No new tech to learn.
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
              Where your patients are going
            </h2>
            <div className="space-y-4">
              {[
                "The phone rings while your front desk is busy — that caller books with the clinic down the street",
                "No-shows punch holes in the schedule, and nobody has time to call them back",
                "Website and email inquiries sit for hours — people book wherever answers first",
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
              Every one of these is a patient who wanted to book with you.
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
              One week. One fix.
              <br />
              More booked patients.
            </h2>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              We find the single biggest leak in your clinic and I fix it —
              done for you, in 7 days, tested by your own front desk before a
              patient ever sees it. It runs quietly in the background. (Yes,
              it&apos;s AI. No, you don&apos;t have to touch it.)
            </p>
          </div>
        </section>

        {/* SLIDE 4 — WHICH PATIENTS DO YOU WANT BACK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={4} />
          <div className="max-w-3xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              Which patients do you want back first?
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  title: "Never miss another call",
                  desc: "Every caller gets answered and booked — even when your front desk is with a patient",
                },
                {
                  title: "Fill the no-show gaps",
                  desc: "Friendly reminders and follow-ups that refill the holes in your schedule",
                },
                {
                  title: "Book patients while you sleep",
                  desc: "Website visitors get answers and book a consult on the spot, 24/7",
                },
                {
                  title: "Get the reviews you've earned",
                  desc: "Happy patients get asked at the right moment — your Google rating catches up to your care",
                },
                {
                  title: "Hire without losing your evenings",
                  desc: "Applicants screened and interviews scheduled for you",
                },
                {
                  title: "See it all on one screen",
                  desc: "Who inquired, who booked, who needs a follow-up — at a glance",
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
            <div className="mt-4 bg-teal-500/10 border border-teal-500/30 rounded-xl p-5 text-center">
              <h3 className="font-bold text-teal-300 mb-1">
                Want brand-new patients too?
              </h3>
              <p className="text-sm text-slate-400">
                I also run ads that fill clinic calendars — after your leak is
                fixed, so the new patients you pay for don&apos;t slip through
                the same cracks. Ask me on the call.
              </p>
            </div>
            <p className="text-center text-slate-500 mt-6 text-sm italic">
              We pick one together on the call — the one that gets you the most
              patients back.
            </p>
          </div>
        </section>

        {/* SLIDE 5 — THE WEEK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={5} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
              Your week
            </h2>
            <p className="text-slate-400 text-center mb-10">
              ~90 minutes a day, around your patient schedule. I do the heavy
              lifting.
            </p>
            <div className="space-y-5">
              {[
                {
                  day: "Day 1",
                  title: "Find the leak",
                  desc: "We look at where patients are slipping away and pick the one fix that brings the most back.",
                },
                {
                  day: "Days 2–5",
                  title: "I fix it",
                  desc: "You watch and shape it. Your front desk tests it against real situations — never with real patient records.",
                },
                {
                  day: "Days 6–7",
                  title: "Patients start coming back",
                  desc: "Your team gets trained, it goes live, and I stay on call for 30 days after.",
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
              Clinics are what I do
            </h2>
            <p className="text-slate-400 text-center mb-10 max-w-xl mx-auto">
              Most of my delivered client work is already in healthcare and
              wellness.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  stat: "Remote therapy platform",
                  desc: "Three separate projects — they came back twice",
                },
                {
                  stat: "Saskatchewan TMS clinic",
                  desc: "Patient follow-up that runs without the front desk",
                },
                {
                  stat: "Counselling & wellness practices",
                  desc: "Growth plans and a hiring pipeline that saved their evenings",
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
              Client names shared on the call, with their permission.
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
                  title: "The leak, fixed and live",
                  desc: "Catching the patients you're currently losing — from Day 7 on. Not a report. Not a plan.",
                },
                {
                  title: "A front desk that can run it",
                  desc: "Simple written instructions — no IT department needed, because you don't have one",
                },
                {
                  title: "Short training videos",
                  desc: "For your team today, and every new hire after them",
                },
                {
                  title: "Me, for 30 more days",
                  desc: "Tweaks, fixes, and questions after launch — included",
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
                  And if I don&apos;t think I can fix your leak in 7 days,
                  I&apos;ll tell you on the call — before you pay a dollar.
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                <h3 className="font-bold text-teal-300 mb-1">
                  Your patients&apos; privacy comes first
                </h3>
                <p className="text-slate-400 text-sm">
                  Nothing here touches medical care or clinical decisions.
                  Follow-ups only go to patients who&apos;ve consented (per
                  Canadian rules), and we never test with real patient records.
                  Your privacy officer stays in the loop.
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
              Ready for a fuller schedule?
            </h2>
            <p className="text-lg md:text-xl text-slate-300 mb-10">
              A 20-minute call. Bring your patient numbers — I&apos;ll show you
              where the leak is, and I&apos;ll tell you honestly if this
              isn&apos;t right for your clinic.
            </p>
            <a
              href={BOOKING_URL}
              className="inline-block bg-teal-600 hover:bg-teal-500 text-white font-bold px-10 py-5 rounded-xl text-xl shadow-2xl shadow-teal-500/40 transition"
            >
              Book Your 20-Minute Call →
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
