import React, { useState } from 'react'


/* ─── Pricing Card ───────────────────────────────────────────────────────── */
function PricingCard({ tier, price, desc, cta, popular, features, yearly }: {
  tier: string; price: number; desc: string; cta: string; popular?: boolean; features: string[]; yearly: boolean;
}) {
  const p = yearly ? Math.round(price * 0.8) : price;
  return (
    <div className={`relative rounded-2xl p-5 sm:p-6 flex flex-col gap-4 border h-full transition-all ${popular ? "bg-blue-600 border-blue-400 shadow-2xl shadow-blue-500/20" : "bg-white/[0.04] border-white/10 hover:border-white/20"}`}>
      {popular && <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-white text-blue-700 text-xs font-bold rounded-full shadow-lg whitespace-nowrap">Most Popular</div>}
      <div>
        <p className={`text-xs font-bold uppercase tracking-widest ${popular?"text-blue-200":"text-gray-500"}`}>{tier}</p>
        <div className="flex items-baseline gap-1 mt-2">
          <span className="text-3xl sm:text-4xl font-bold text-white">${p}</span>
          <span className={`text-sm ${popular?"text-blue-200":"text-gray-500"}`}>/month</span>
        </div>
        <p className={`text-sm mt-2 leading-snug ${popular?"text-blue-100":"text-gray-400"}`}>{desc}</p>
      </div>
      <button className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${popular?"bg-white text-blue-700 hover:bg-blue-50":"bg-white/10 text-white hover:bg-white/20 border border-white/10"}`}>{cta}</button>
      <div className={`w-full border-t ${popular?"border-blue-500":"border-white/10"}`}/>
      <ul className="space-y-2.5 flex-1">
        {features.map(f=>(
          <li key={f} className="flex items-start gap-2 text-sm">
            <svg className={`w-4 h-4 mt-0.5 flex-shrink-0 ${popular?"text-white":"text-blue-400"}`} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
            </svg>
            <span className={`text-xs sm:text-sm ${popular?"text-blue-100":"text-gray-300"}`}>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}



const Pricing = () => {

 const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-16  sm:py-24 lg:py-28 px-4 sm:px-6 bg-white/2 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">Pricing</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Pricing that <span className="gradient-text">scales with your hiring</span></h2>
            <p className="text-gray-400 mb-7 sm:mb-8 text-sm sm:text-base">Start free. Upgrade when you&apos;re ready. No contracts, cancel anytime.</p>
            <div className="inline-flex items-center gap-1 bg-white/5 border border-white/10 rounded-full p-1">
              {[["Monthly",false],["Yearly — Save 20%",true]].map(([l,v])=>(
                <button key={String(v)} onClick={()=>setYearly(v as boolean)}
                  className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${yearly===(v as boolean)?"bg-blue-600 text-white shadow":"text-gray-400 hover:text-white"}`}>
                  {l as string}
                </button>
              ))}
            </div>
          </div>

          {/* Pricing — stacked mobile, 3-col md+ with popular card elevated */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-4 lg:gap-6 items-start">
            <div className="md:mt-4">
              <PricingCard tier="Starter" price={0} desc="For small teams just getting started with AI interviewing." cta="Start for Free" yearly={yearly}
                features={["50 AI interviews/month","Voice + text interviews","Objective scoring reports","3 custom question banks","Email support"]}/>
            </div>
            <div className="md:-mt-2">
              <PricingCard tier="Growth" price={49} desc="For scaling teams that need higher volume and deeper insights." cta="Get Started" popular yearly={yearly}
                features={["500 AI interviews/month","Live voice + follow-up AI","Full candidate report suite","Unlimited question banks","ATS integrations","Team collaboration","Priority support","Bias detection reports"]}/>
            </div>
            <div className="md:mt-4">
              <PricingCard tier="Enterprise" price={149} desc="For large organizations with custom compliance and volume needs." cta="Talk to Sales" yearly={yearly}
                features={["Unlimited interviews","Custom AI voice & persona","SOC 2 & GDPR compliance","Dedicated account manager","Custom ATS integration","SLA guarantee","White-label option"]}/>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Pricing