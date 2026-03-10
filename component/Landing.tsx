"use client"

import { useState, useEffect } from "react";
import Testimonials from "./Testimonials";
import Hero from "./Hero";
import BentoGrid from "./BentoGrid";
import Footer from "./Footer";
import Pricing from "./Pricing";
import Features from "./Features";
import Navbar from "./Navbar";





const steps = [
  { num: "01", title: "Define Your Interview", desc: "Set the role, seniority, and skills you are hiring for. Build a custom question bank or let the AI generate one for you in seconds." },
  { num: "02", title: "Invite Candidates", desc: "Send candidates a simple link. They join on any device with no app download needed. The AI greets them and kicks off the live voice interview automatically." },
  { num: "03", title: "AI Conducts the Interview", desc: "The AI leads a full structured interview using voice, asks intelligent follow-up questions, and evaluates responses in real time as the conversation unfolds." },
  { num: "04", title: "Review Objective Reports", desc: "Get a complete score report for every candidate. Compare, shortlist, and make data-driven hiring decisions in minutes — not weeks." },
];

const Landing = () => {
  const [yearly, setYearly] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [voiceActive, setVoiceActive] = useState(true);
  useEffect(() => {
    const a = setInterval(() => setActiveStep(s => (s + 1) % steps.length), 3500);
    const b = setInterval(() => setVoiceActive(v => !v), 1800);
    return () => { clearInterval(a); clearInterval(b); };
  }, []);
  const waveHeights = [4, 12, 8, 20, 14, 6, 18, 10, 22, 8, 16, 5];

  return (
    <>


      <Navbar />

      {/* ══════════ HERO ══════════ */}
      <Hero />

      {/* ══════════ BENTO ══════════ */}
      <BentoGrid />

      {/* ══════════ HOW IT WORKS ══════════ */}
      <section id="how-it-works" className="py-16   sm:py-24 lg:py-28 px-4 sm:px-6 bg-white/2 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">The Process</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">From job opening to <span className="gradient-text">hired in hours</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">Four simple steps — no setup complexity, no recruiter bottleneck.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            {steps.map((step, i) => (
              <button key={i} onClick={() => setActiveStep(i)}
                className={`text-left rounded-2xl p-4 sm:p-6 border transition-all duration-300 ${activeStep === i ? "border-blue-500/40 bg-blue-600/10 shadow-lg shadow-blue-500/10" : "border-white/10 bg-white/[0.03] hover:border-white/20"}`}>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-xs font-bold px-2 py-1 rounded-md font-mono tracking-wider flex-shrink-0 ${activeStep === i ? "bg-blue-600 text-white" : "bg-white/10 text-gray-500"}`}>{step.num}</span>
                  <h3 className={`font-bold text-sm sm:text-base leading-snug ${activeStep === i ? "text-white" : "text-gray-400"}`}>{step.title}</h3>
                </div>
                <div className={`overflow-hidden transition-all duration-300 ${activeStep === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pt-1">{step.desc}</p>
                </div>
                {activeStep !== i && <div className="w-8 h-0.5 bg-white/10 rounded-full mt-1" />}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ FEATURES ══════════ */}

      <Features />
      {/* ══════════ PRICING ══════════ */}
      <Pricing />

      {/* ══════════ TESTIMONIALS ══════════ */}
      <Testimonials />
      {/* ══════════ FAQ ══════════ */}


      {/* ══════════ CTA ══════════ */}
      <section className="py-12  sm:py-20 px-4 sm:px-16">
        <div className="max-w-5xl mx-auto relative rounded-2xl sm:rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-br from-blue-700 via-blue-600 to-indigo-700" />
          <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 80% 50%,rgba(139,92,246,.3) 0%,transparent 50%)" }} />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='1.5' fill='%23fff' fill-opacity='.2'/%3E%3C/svg%3E")` }} />
          <div className="relative z-10 text-center py-12 sm:py-20 px-5 sm:px-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white/80 text-xs font-medium mb-5 sm:mb-6">
              🎙️ No credit card required · Up and running in 5 minutes
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4 leading-tight">
              Hire faster. Hire smarter.<br />Start interviewing today.
            </h2>
            <p className="text-blue-100 mb-7 sm:mb-8 text-sm sm:text-lg">Join 2,400+ companies that replaced manual screening with InterviewIQ.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl bg-white text-blue-700 font-bold text-sm hover:bg-blue-50 transition-all hover:shadow-2xl hover:shadow-black/20">
                Start Your Free Trial →
              </button>
              <button className="w-full sm:w-auto px-8 py-3.5 sm:py-4 rounded-xl bg-white/15 border border-white/25 text-white font-bold text-sm hover:bg-white/20 transition-all">
                Book a Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ FOOTER ══════════ */}
      <Footer />
    </>
  );
};

export default Landing;