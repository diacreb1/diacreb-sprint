"use client";

import { useState } from "react";

const QUESTIONS = [
  {
    question: "What kind of clinic do you run?",
    options: [
      "Physiotherapy / chiropractic",
      "Dental",
      "Mental health & counselling",
      "Med spa / aesthetics",
      "Other healthcare or wellness",
    ],
  },
  {
    question: "What's the bigger problem right now?",
    options: [
      "Not enough new inquiries coming in",
      "Inquiries come in but slip away — missed calls, no-shows",
      "Both",
    ],
  },
  {
    question:
      "Ads need their own budget, paid straight to Facebook and Google — most clinics start around $1,000/month. Ready for that?",
    options: ["Yes", "Not sure yet — let's talk about it"],
  },
];

export default function QuizCta({ bookingUrl }: { bookingUrl: string }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  const done = step >= QUESTIONS.length;

  function reset() {
    setOpen(false);
    setStep(0);
  }

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="inline-block bg-teal-600 hover:bg-teal-500 text-white font-bold px-10 py-5 rounded-xl text-xl shadow-2xl shadow-teal-500/40 transition"
      >
        See how this works →
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/90 px-4">
          <div className="relative w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-8 text-left">
            <button
              onClick={reset}
              aria-label="Close"
              className="absolute top-4 right-4 text-slate-500 hover:text-white text-xl leading-none"
            >
              ×
            </button>

            {!done ? (
              <>
                <p className="text-xs uppercase tracking-wider text-teal-400 font-bold mb-3">
                  Question {step + 1} of {QUESTIONS.length}
                </p>
                <h3 className="text-xl font-bold mb-6">
                  {QUESTIONS[step].question}
                </h3>
                <div className="space-y-3">
                  {QUESTIONS[step].options.map((option) => (
                    <button
                      key={option}
                      onClick={() => setStep(step + 1)}
                      className="w-full text-left bg-slate-950 border border-slate-700 hover:border-teal-500 rounded-xl px-5 py-4 transition"
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-2">
                <h3 className="text-2xl font-bold mb-3">
                  You&apos;re a fit. Let&apos;s talk.
                </h3>
                <p className="text-slate-400 mb-8">
                  A 20-minute call — I&apos;ll show you where your next
                  patients are coming from and exactly how the $250/week plan
                  works for your clinic.
                </p>
                <a
                  href={bookingUrl}
                  className="inline-block w-full bg-teal-600 hover:bg-teal-500 text-white font-bold px-8 py-4 rounded-xl text-lg transition"
                >
                  Book Your 20-Minute Call →
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
