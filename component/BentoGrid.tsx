import React, { useEffect, useState } from 'react'

const BentoGrid = () => {
  const [voiceActive, setVoiceActive] = useState(true);
  useEffect(() => {
    const b = setInterval(()=>setVoiceActive(v=>!v), 1800);
    return ()=>{  clearInterval(b); };
  }, []);

const waveHeights = [4,12,8,20,14,6,18,10,22,8,16,5];
  return (
      <section id="bento" className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">Core Capabilities</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Everything your hiring <span className="gradient-text">process needs</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">From live voice interviews to objective scoring — InterviewIQ handles every step so your team focuses on the final decision.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1 – Voice */}
          <div className="ch md:col-span-2 rounded-2xl border border-white/10 bg-white/4 p-5 sm:p-6 overflow-hidden relative">
            <div className="flex items-center gap-2 mb-1">
              <span>🎙️</span>
              <h3 className="text-base sm:text-lg font-bold text-white">Live Voice Interviews</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4 sm:mb-5 ml-6">Real spoken conversations — candidates talk, the AI listens, adapts, and probes deeper in real time.</p>
            <div className="bg-[#0d0d1a] rounded-xl p-3 sm:p-4 border border-white/5 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0 text-xs font-bold mic-ring">AI</div>
                <div className="bg-blue-600/20 border border-blue-500/20 rounded-2xl rounded-tl-none px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-gray-200 max-w-xs">
                  Tell me about a time you had to make a difficult technical decision under pressure. What was your process?
                </div>
              </div>
              <div className="flex items-center gap-3 pl-11">
                <div className="flex items-center gap-0.75 h-7">
                  {waveHeights.map((h,i)=>(
                    <div key={i} className={`w-0.75 rounded-full transition-all duration-500 ${voiceActive?"bg-blue-400":"bg-white/20"}`} style={{height:`${voiceActive?h:4}px`}}/>
                  ))}
                </div>
                <span className="text-xs text-gray-500">Candidate responding...</span>
              </div>
              <div className="flex items-center gap-2 pl-11">
                <div className="flex gap-1">
                  <div className="dot1 w-1.5 h-1.5 rounded-full bg-blue-400"/>
                  <div className="dot2 w-1.5 h-1.5 rounded-full bg-blue-400"/>
                  <div className="dot3 w-1.5 h-1.5 rounded-full bg-blue-400"/>
                </div>
                <span className="text-xs text-gray-600">AI analyzing response...</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"/>
          </div>

          {/* Card 2 – Score */}
          <div className="ch rounded-2xl border border-white/10 bg-white/4 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-1">
              <span>📊</span>
              <h3 className="text-base sm:text-lg font-bold text-white">Objective Scoring</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">Every candidate scored on the same rubric. Zero bias, full transparency.</p>
            <div className="space-y-3">
              {[{l:"Communication",s:88},{l:"Technical Skills",s:74},{l:"Problem Solving",s:92},{l:"Culture Fit",s:81}].map(({l,s})=>(
                <div key={l}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-400">{l}</span>
                    <span className="text-white font-semibold">{s}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-linear-to-r from-blue-600 to-blue-400 rounded-full" style={{width:`${s}%`}}/>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
              <span className="text-xs text-gray-500">Overall Score</span>
              <span className="text-xl sm:text-2xl font-bold gradient-text">84 / 100</span>
            </div>
          </div>

          {/* Card 3 – Questions */}
          <div className="ch rounded-2xl border border-white/10 bg-white/4 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-1">
              <span>🧠</span>
              <h3 className="text-base sm:text-lg font-bold text-white">Custom Question Banks</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">Role-specific questions, or let the AI generate a full bank in seconds.</p>
            <div className="space-y-2">
              {["Describe your debugging process","How do you handle tech debt?","Walk me through system design for...","+ AI generates follow-ups dynamically"].map((q,i)=>(
                <div key={i} className={`text-xs px-3 py-2.5 rounded-lg leading-relaxed ${i===3?"bg-blue-600/15 border border-blue-500/20 text-blue-300":"bg-white/5 border border-white/5 text-gray-400"}`}>
                  {i<3&&<span className="text-gray-600 mr-2">{i+1}.</span>}{q}
                </div>
              ))}
            </div>
          </div>

          {/* Card 4 – Reports */}
          <div className="ch md:col-span-2 rounded-2xl border border-white/10 bg-white/4 p-5 sm:p-6 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-1">
              <span>📋</span>
              <h3 className="text-base sm:text-lg font-bold text-white">Instant Candidate Reports</h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-400 mb-4">Full structured reports delivered the moment the interview ends — shareable in one click.</p>
            <div className="bg-[#0d0d1a] rounded-xl p-3 sm:p-4 border border-white/5">
              <div className="flex flex-wrap sm:flex-nowrap items-start gap-3 mb-4">
                <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="c" className="w-9 sm:w-10 h-9 sm:h-10 rounded-full ring-2 ring-white/10 flex-shrink-0"/>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-semibold text-xs sm:text-sm">Jordan Lee — Senior Engineer</p>
                  <p className="text-gray-500 text-xs mt-0.5">Interviewed 2 hours ago · 34 min session</p>
                </div>
                <span className="px-2 sm:px-2.5 py-1 bg-green-500/15 border border-green-500/25 text-green-400 text-xs font-semibold rounded-lg flex-shrink-0">Recommended ✓</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                {[["Strengths","System design, clear communicator, strong ownership mindset","text-blue-300"],["Concerns","Limited distributed systems experience; shallow on caching strategies","text-yellow-300"],["Next Step","Move to technical panel. Strong culture fit, verify systems depth.","text-green-300"]].map(([t,tx,c])=>(
                  <div key={t} className="bg-white/5 rounded-lg p-2.5 sm:p-3">
                    <p className={`text-xs font-bold mb-1 ${c}`}>{t}</p>
                    <p className="text-gray-400 text-xs leading-relaxed">{tx}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-48 h-48 bg-violet-500/5 rounded-full blur-3xl pointer-events-none"/>
          </div>
        </div>
      </section>
  )
}

export default BentoGrid