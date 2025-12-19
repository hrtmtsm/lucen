"use client";

import { useState } from "react";
import Image from "next/image";
import { Radar, Camera, Layers, Link2, ScanLine, ListChecks } from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSuccessMessage("");
    setErrorMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.ok) {
        setSuccessMessage("You're on the list ✨");
        setEmail("");
      } else {
        setErrorMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reusable waitlist form component
  const WaitlistForm = ({ 
    className = "", 
    showSubtext = true,
    buttonText = "Join Waitlist"
  }: { 
    className?: string; 
    showSubtext?: boolean;
    buttonText?: string;
  }) => (
    <form onSubmit={handleSubmit} className={className}>
      <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          disabled={isSubmitting}
          className="flex-1 border border-neutral-200 rounded-2xl px-5 py-4 text-base bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand disabled:opacity-50 transition-all"
          placeholder="Enter your email"
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="bg-[#0C8CE9] text-white font-medium px-6 py-3 rounded-lg shadow-sm hover:shadow-md hover:bg-[#0A79C9] transition-all sm:w-auto w-full disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Joining..." : buttonText}
        </button>
      </div>
      {successMessage && (
        <p className="mt-4 text-sm text-emerald-600 text-center">{successMessage}</p>
      )}
      {errorMessage && (
        <p className="mt-4 text-sm text-red-600 text-center">{errorMessage}</p>
      )}
      {showSubtext && (
        <p className="text-neutral-500 text-sm mt-4 text-center">
          Early access only. No spam.
        </p>
      )}
    </form>
  );

  return (
    <main className="bg-white text-black antialiased">
      {/* TOP NAV */}
      <nav className="max-w-7xl mx-auto px-6 sm:px-8 pt-8 pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-brand to-[#0A7BC8] shadow-sm"></div>
            <span className="font-semibold text-lg tracking-tight text-neutral-900">Lucen</span>
          </div>
          <a href="#" className="text-sm text-neutral-600 hover:text-neutral-900 transition-colors">
            Early access
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-32">
        <div className="flex flex-col items-center text-center">
          {/* HEADLINE */}
          <h1 className="text-4xl md:text-6xl font-bold leading-tight md:leading-[1.05] text-neutral-900 max-w-4xl mx-auto mt-20 md:mt-32 mb-12 sm:mb-16">
            Your UI is drifting.<br />Lucen reveals where it breaks.
          </h1>

          {/* SUBHEADLINE */}
          <p className="text-xl sm:text-2xl text-neutral-600 leading-relaxed max-w-3xl mb-12 sm:mb-16">
            Automatically scan your product and detect every place your implementation breaks your design system.
          </p>

          {/* WAITLIST CTA */}
          <div className="w-full max-w-lg mb-16 sm:mb-20">
            <WaitlistForm />
          </div>

          {/* HERO MOCKUP IMAGE */}
          <div className="w-full max-w-lg sm:max-w-2xl">
            <div className="rounded-3xl border border-neutral-200/80 bg-white/80 backdrop-blur-sm shadow-2xl shadow-black/5 p-6 sm:p-8">
              <div className="rounded-2xl overflow-hidden bg-neutral-50">
                <Image
                  src="/hero-mock.png"
                  alt="Lucen design drift dashboard showing UI violations"
                  width={960}
                  height={600}
                  className="w-full h-auto rounded-xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-32">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              icon: <Radar className="w-7 h-7 text-neutral-900 mb-4 opacity-80" />,
              title: "Find Design Drift Automatically",
              desc: "Scan Storybook or staging URLs and instantly detect mismatches."
            },
            {
              icon: <Camera className="w-7 h-7 text-neutral-900 mb-4 opacity-80" />,
              title: "Visual Evidence for Every Issue",
              desc: "Screenshots, expected vs actual specs, and CSS diffs."
            },
            {
              icon: <Layers className="w-7 h-7 text-neutral-900 mb-4 opacity-80" />,
              title: "Design System Aware",
              desc: "Understands tokens, components, spacing rules, and variants."
            }
          ].map((item) => (
            <div
              key={item.title}
              className="border border-neutral-200/60 rounded-3xl p-8 bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-center md:justify-start">
                {item.icon}
              </div>
              <h3 className="font-semibold text-xl text-neutral-900 mb-3">{item.title}</h3>
              <p className="text-base text-neutral-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 pb-32">
        <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 text-center mb-16 tracking-tight">
          How it works
        </h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
          {[
            {
              step: "1",
              icon: <Link2 className="w-6 h-6 text-neutral-800 opacity-80" />,
              title: "Paste URL",
              desc: "Storybook, staging, or production."
            },
            {
              step: "2",
              icon: <ScanLine className="w-6 h-6 text-neutral-800 opacity-80" />,
              title: "Run Scan",
              desc: "Lucen crawls your UI and extracts computed styles."
            },
            {
              step: "3",
              icon: <ListChecks className="w-6 h-6 text-neutral-800 opacity-80" />,
              title: "Review Violations",
              desc: "See structured drift reports with visuals and token mismatches."
            }
          ].map((item, index) => (
            <div key={item.step} className="relative">
              <div className="h-full flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white shadow-sm px-8 py-10">
                <div className="flex flex-col items-center">
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-neutral-900 text-white text-sm font-medium mb-4">
                    {item.step}
                  </div>
                  <div className="mb-6">
                    {item.icon}
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-base font-semibold text-neutral-900">{item.title}</h3>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </div>
              {index < 2 && (
                <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <div className="w-6 h-6 flex items-center justify-center bg-white rounded-full shadow-sm">
                    <svg className="w-4 h-4 text-neutral-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* SECONDARY CTA */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 pb-32">
        <div className="border border-neutral-200/60 rounded-3xl p-12 sm:p-16 bg-gradient-to-br from-neutral-50 to-white text-center shadow-sm">
          <h2 className="text-4xl sm:text-5xl font-bold text-neutral-900 mb-6 tracking-tight">
            Be the first to try Lucen.
          </h2>
          <WaitlistForm className="mt-8" showSubtext={false} />
          <p className="text-neutral-500 text-sm mt-6">
            Launching early 2025.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-neutral-200/60 py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-brand to-[#0A7BC8]"></div>
            <span className="text-sm text-neutral-500">Lucen</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-neutral-500">
            <a href="#" className="hover:text-neutral-900 transition-colors">Privacy</a>
            <span>·</span>
            <a href="#" className="hover:text-neutral-900 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
