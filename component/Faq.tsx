import React, { useState } from 'react'


function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button onClick={()=>setOpen(!open)} className="w-full flex items-center justify-between py-4 sm:py-5 text-left font-medium hover:text-blue-400 transition-colors group gap-4">
        <span className="text-sm sm:text-base text-white group-hover:text-blue-400">{q}</span>
        <svg className={`w-5 h-5 flex-shrink-0 text-gray-500 group-hover:text-blue-400 transition-transform duration-200 ${open?"rotate-180":""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7"/>
        </svg>
      </button>
      {open && <p className="pb-5 text-xs sm:text-sm text-gray-400 leading-relaxed">{a}</p>}
    </div>
  );
}


const Faq = () => {


const faqs = [
  { q: "How does the live voice interview work?", a: "The AI conducts a real-time spoken conversation with candidates using natural voice synthesis. It listens, understands responses, asks intelligent follow-up questions, and adapts the conversation — just like a human interviewer would." },
  { q: "How are candidates scored objectively?", a: "Every candidate is evaluated on a consistent, customizable rubric covering communication clarity, answer quality, role-specific knowledge, and behavioral competencies. Scores are generated automatically and are free from interviewer bias." },
  { q: "Can I customize the interview questions?", a: "Yes. You can build custom question banks per role, seniority level, or department. The AI also dynamically generates follow-up questions based on each candidate's answers to probe deeper where it matters." },
  { q: "What kind of reports do I receive?", a: "After each interview you get a full structured report with a score breakdown, key strengths, areas of concern, direct answer transcripts, and an overall hiring recommendation — ready to share with your team instantly." },
  { q: "Is the platform suitable for technical roles?", a: "Absolutely. The AI can conduct technical screening interviews, ask coding-style questions verbally, and evaluate problem-solving approaches. It has been trained across engineering, product, design, sales, and more." },
  { q: "How does it integrate with our existing ATS?", a: "We offer native integrations with Greenhouse, Lever, Workday, and 50+ other ATS platforms. Every completed interview automatically syncs the report and scores back to your ATS pipeline." },
];
  return (
  <section className="py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">Got Questions?</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Frequently <span className="gradient-text">Asked Questions</span></h2>
            <p className="text-gray-400 text-sm sm:text-base">Everything you need to know about InterviewIQ.</p>
          </div>
          {faqs.map(f=><FaqItem key={f.q} q={f.q} a={f.a}/>)}
        </div>
      </section>
  )
}

export default Faq