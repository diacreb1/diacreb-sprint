import type { Metadata } from "next";
import QuizCta from "./QuizCta";
import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "@/lib/seo";

export const metadata: Metadata = {
  title:
    "Clinic Growth Plan — Everything a $5K/Month Agency Does, For $250 a Week",
  description:
    "Ads that bring new patients to your clinic, and every call, click, and message answered and booked. Done for you. Cancel anytime. No contracts.",
  alternates: {
    canonical: "/clinic",
  },
  openGraph: {
    title: "Clinic Growth Plan — More Patients, $250 a Week",
    description:
      "Everything a $5,000/month marketing agency does for your clinic — for $250 a week. Cancel anytime. No contracts.",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clinic Growth Plan — More Patients, $250 a Week",
    description:
      "Everything a $5,000/month marketing agency does for your clinic — for $250 a week. Cancel anytime. No contracts.",
  },
};

const BOOKING_URL =
  "https://calendly.com/diacre/ai-sprint?utm_source=clinic_page&utm_medium=website&utm_campaign=clinic_growth_plan";

function SlideNumber({ n }: { n: number }) {
  return (
    <div className="absolute top-6 right-6 text-sm font-mono text-slate-600">
      {String(n).padStart(2, "0")} / 09
    </div>
  );
}

export default function ClinicPage() {
  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${SITE_NAME} for Clinics`,
    url: `${SITE_URL}/clinic`,
    email: CONTACT_EMAIL,
    parentOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    founder: {
      "@type": "Person",
      name: "Diacre",
      url: SITE_URL,
    },
    description:
      "Clinic growth plan: ads that bring new patients to your clinic and every call, click, and message answered and booked. $250 a week, no contracts, cancel anytime.",
  };
  return (
    <main className="bg-slate-950 text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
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
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.05] mb-6">
              Everything a $5,000/Month Agency Does for Your Clinic.{" "}
              <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                For $250 a Week.
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8">
              Ads that bring new patients to your door — and every call, click,
              and message answered and booked. Done for you.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 mb-10 text-sm text-slate-300">
              <span className="bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5">
                Cancel anytime
              </span>
              <span className="bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5">
                No contracts
              </span>
              <span className="bg-slate-900/80 border border-slate-800 rounded-full px-4 py-1.5">
                Built only for clinics
              </span>
            </div>
            <QuizCta bookingUrl={BOOKING_URL} />
            <div className="mt-10 text-slate-500 text-sm animate-bounce">
              or scroll ↓
            </div>
          </div>
        </section>

        {/* SLIDE 2 — THE PROBLEM */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={2} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              Where do your new patients come from today?
            </h2>
            <div className="space-y-4">
              {[
                "Referrals and word of mouth — great, but you can't turn them up when the schedule is light",
                "People in your area are searching for your care right now — and finding the clinic that advertises",
                "When someone does call, your front desk is busy — so they book down the street",
                "Website inquiries sit for hours — people book wherever answers first",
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
              Your growth shouldn&apos;t depend on luck.
            </p>
          </div>
        </section>

        {/* SLIDE 3 — THE OFFER */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={3} />
          <div className="max-w-2xl mx-auto px-6 text-center pb-20">
            <div className="text-teal-400 font-bold uppercase tracking-wider text-sm mb-4">
              The Clinic Growth Plan
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              New patients in.
              <br />
              None slipping away.
            </h2>
            <p className="text-lg md:text-xl text-slate-300 leading-relaxed">
              Two jobs, every single week: I run ads that put your clinic in
              front of locals already looking for your care — and I make sure
              every one of them gets answered and booked, even when your front
              desk is slammed. Done for you, tested by your own team. (Yes,
              there&apos;s AI inside. No, you don&apos;t have to touch it.)
            </p>
          </div>
        </section>

        {/* SLIDE 4 — THE ENGINE */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={4} />
          <div className="max-w-3xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              How the patients show up
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[
                {
                  title: "Show up where patients are looking",
                  desc: "Facebook, Instagram, and Google ads — run for you, aimed at people near your clinic",
                },
                {
                  title: "Turn clicks into consults",
                  desc: "Visitors get their questions answered and book on the spot, 24/7 — not a form that goes nowhere",
                },
                {
                  title: "Never miss the call",
                  desc: "Every caller gets answered and booked — even when your front desk is with a patient",
                },
                {
                  title: "Keep the schedule full",
                  desc: "Friendly reminders and follow-ups so the patients you paid to reach actually show up",
                },
                {
                  title: "Become the obvious choice",
                  desc: "Happy patients get asked for reviews at the right moment — your rating catches up to your care",
                },
                {
                  title: "Know exactly what's working",
                  desc: "Who clicked, who called, who booked — one simple weekly number you can read in 10 seconds",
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
            <p className="text-center text-slate-500 mt-6 text-sm italic">
              Because I only work with clinics, your ads start from what
              already works — not from a blank page.
            </p>
          </div>
        </section>

        {/* SLIDE 5 — YOUR FIRST WEEK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={5} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-center">
              Your first week
            </h2>
            <p className="text-slate-400 text-center mb-10">
              ~90 minutes a day, around your patient schedule. I do the heavy
              lifting — and after week one, it just runs.
            </p>
            <div className="space-y-5">
              {[
                {
                  day: "Day 1",
                  title: "Find your patients",
                  desc: "We map who your best patients are, what they're searching for, and where inquiries slip away today.",
                },
                {
                  day: "Days 2–5",
                  title: "I build and launch",
                  desc: "Ads go up, and the path from click and call to booked appointment gets built. Your front desk tests everything — never with real patient records.",
                },
                {
                  day: "Days 6–7",
                  title: "Patients start arriving",
                  desc: "Your team gets trained, everything goes live — and from then on I manage it week after week.",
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
              wellness — and I run the ads myself, not through a middleman.
            </p>
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                {
                  stat: "Remote therapy platform",
                  desc: "Three separate projects — they came back twice",
                },
                {
                  stat: "Saskatchewan TMS clinic",
                  desc: "Marketing and patient follow-up that runs without the front desk",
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

        {/* SLIDE 7 — WHAT YOU GET EVERY WEEK */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center bg-slate-900/30">
          <SlideNumber n={7} />
          <div className="max-w-2xl mx-auto px-6 pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-10 text-center">
              What $250 a week gets you
            </h2>
            <div className="space-y-4">
              {[
                {
                  title: "Your ads, run for you — every week",
                  desc: "Written, launched, watched, and improved on Facebook, Instagram, and Google. You never touch Ads Manager.",
                },
                {
                  title: "Every inquiry answered and booked",
                  desc: "Calls, clicks, and messages all land in the schedule — so the patients you pay to reach actually arrive",
                },
                {
                  title: "One number every week",
                  desc: "Who clicked, who called, who booked — readable in 10 seconds, no marketing report to decode",
                },
                {
                  title: "Walk away whenever",
                  desc: "No contracts, no lock-in, cancel anytime. I earn the next week every week.",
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

        {/* SLIDE 8 — TERMS, HONESTY, PRIVACY */}
        <section className="relative min-h-[100svh] snap-start flex items-center justify-center">
          <SlideNumber n={8} />
          <div className="max-w-2xl mx-auto px-6 text-center pb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-3">
              $250 a week. That&apos;s it.
            </h2>
            <p className="text-slate-400 mb-8">
              For most clinics, that&apos;s less than the value of a single new
              patient a month.
            </p>
            <div className="space-y-4 text-left">
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                <h3 className="font-bold text-teal-300 mb-1">
                  No fine print
                </h3>
                <p className="text-slate-400 text-sm">
                  Your ad budget is separate, stays in your control, and goes
                  straight to the ad platforms — not to me. There&apos;s a
                  one-time launch setup for your first week, agreed together on
                  the call before you pay anything. No percentage of your ad
                  spend, ever.
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                <h3 className="font-bold text-teal-300 mb-1">
                  An honest promise
                </h3>
                <p className="text-slate-400 text-sm">
                  Nobody can guarantee you an exact number of new patients —
                  anyone who does is guessing with your money. What I guarantee
                  is the work: ads live and every inquiry handled by Day 7, and
                  you can cancel any week after that. If I don&apos;t think
                  this can work for your clinic, I&apos;ll tell you on the call
                  — before you pay a dollar.
                </p>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-5">
                <h3 className="font-bold text-teal-300 mb-1">
                  Your patients&apos; privacy comes first
                </h3>
                <p className="text-slate-400 text-sm">
                  Nothing here touches medical care or clinical decisions. Ads
                  follow the health advertising rules on every platform,
                  follow-ups only go to patients who&apos;ve consented (per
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
              A 20-minute call. Bring your numbers — I&apos;ll show you where
              your next patients are coming from, and I&apos;ll tell you
              honestly if this isn&apos;t right for your clinic yet.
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
