import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-white/5 py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-8 md:gap-10">
          <div className="col-span-2 md:col-span-2">
            <a href="#" className="font-bold text-xl text-white flex items-center gap-2 mb-3">
              <span className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-xs flex-shrink-0">🎙</span>
              <span className="text-blue-400">Interview</span>IQ
            </a>
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs">AI-powered live voice interviews with objective scoring and instant reports. Hire better, faster.</p>
            <div className="flex flex-wrap gap-2 sm:gap-3 mt-5">
              {["Twitter","LinkedIn","GitHub"].map(s=>(
                <a key={s} href="#" className="text-xs text-gray-600 hover:text-gray-300 transition-colors px-3 py-1.5 rounded-lg border border-white/5 hover:border-white/15">{s}</a>
              ))}
            </div>
          </div>
          {[{l:"Product",ls:["Features","Pricing","Integrations","Changelog","Roadmap"]},{l:"Company",ls:["About","Blog","Careers","Press","Contact"]},{l:"Legal",ls:["Privacy Policy","Terms of Service","GDPR","Security","SOC 2"]}].map(col=>(
            <div key={col.l} className="col-span-1">
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">{col.l}</h4>
              <ul className="space-y-2 sm:space-y-2.5">
                {col.ls.map(link=>(
                  <li key={link}><a href="#" className="text-xs sm:text-sm text-gray-500 hover:text-gray-200 transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto mt-10 sm:mt-14 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <span>© {new Date().getFullYear()} InterviewIQ Inc. All rights reserved.</span>
          <span>Made with ❤️ for better hiring</span>
        </div>
      </footer>
  )
}

export default Footer