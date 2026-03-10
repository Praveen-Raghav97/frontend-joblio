import React from 'react'

const Features = () => {
  return (
     <section id="features" className="py-16  sm:py-24 lg:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">Enterprise Ready</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Built for <span className="gradient-text">secure, scalable hiring</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">Advanced security, ATS integrations, and team collaboration — everything you need as you scale.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {icon:"🔐",tag:"Enterprise Security",title:"Bank-grade Data Protection",desc:"All interview recordings, transcripts, and candidate data are encrypted with AES-256. SOC 2 Type II certified. GDPR compliant. Your data is never used to train our models."},
            {icon:"⚡",tag:"Unlimited Scale",title:"Interview Thousands at Once",desc:"Run parallel interviews simultaneously with no drop in quality. Scale from 10 candidates to 10,000 without adding a single recruiter to your team."},
            {icon:"🔗",tag:"50+ Integrations",title:"Connects to Your ATS",desc:"Native integrations with Greenhouse, Lever, Workday, Ashby, and more. Interview scores and reports sync automatically to your existing hiring pipeline."},
          ].map(f=>(
            <div key={f.title} className="ch rounded-2xl border border-white/10 bg-white/4 p-5 sm:p-7 group">
              <div className="w-10 sm:w-11 h-10 sm:h-11 rounded-xl bg-blue-600/15 flex items-center justify-center text-lg sm:text-xl mb-4 sm:mb-5 group-hover:bg-blue-600/25 transition-colors">{f.icon}</div>
              <div className="inline-block px-2 py-0.5 bg-blue-500/15 text-blue-400 text-xs rounded-md mb-3 font-medium">{f.tag}</div>
              <h3 className="text-base sm:text-lg font-bold text-white mb-2">{f.title}</h3>
              <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
  )
}

export default Features