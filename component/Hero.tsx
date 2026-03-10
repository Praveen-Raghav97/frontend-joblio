import React from 'react'

const Hero = () => {
    return (
        <section id="hero" className="relative
        min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 pt-20 pb-16 overflow-hidden grid-lines">
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="blob absolute top-[10%] left-[5%] sm:left-[20%] w-56 sm:w-96 lg:w-125 h-56 sm:h-96 lg:h-125 bg-blue-600/10 rounded-full blur-3xl" />
                <div className="blob2 absolute bottom-[10%] right-[5%] sm:right-[15%] w-44 sm:w-72 lg:w-95 h-44 sm:h-72 lg:h-95 bg-violet-600/8 rounded-full blur-3xl" />
                <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-blue-500/30 to-transparent" />
            </div>

            <div className="relative z-10 w-full max-w-4xl mx-auto">
                {/* Badge */}
                <div className="fu1 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-medium mb-6 sm:mb-8">
                    <span className="relative flex h-2 w-2 shrink-0">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500" />
                    </span>
                    Introducing AI-powered live voice interviews
                </div>

                {/* Headline — scales across all breakpoints */}
                <h1 className="fu2 text-[clamp(2rem,6vw,4.5rem)] font-extrabold leading-[1.06] mb-5 sm:mb-6 tracking-tight">
                    <span className="text-white">Your AI Agent That</span><br />
                    <span className="gradient-text">Interviews Candidates</span><br />
                    <span className="text-white">Smarter Than Humans</span>
                </h1>

                <p className="fu3 text-sm sm:text-lg text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed">
                    Conduct live voice interviews, ask intelligent follow-up questions, score candidates objectively on every dimension, and deliver structured reports — fully automated, 24/7.
                </p>

                {/* CTA buttons */}
                <div className=" flex flex-col xs:flex-row gap-3 justify-center items-stretch xs:items-center">
                    <button className="px-7 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all hover:shadow-xl hover:shadow-blue-500/30 text-sm">
                        Start Interviewing Free →
                    </button>
                    <button className="px-7  py-3.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold transition-all text-sm flex items-center justify-center gap-2">
                        <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                        </svg>
                        Watch Demo
                    </button>
                </div>

                {/* Social proof pills */}
                <div className="fu3 mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                        <div className="flex -space-x-2">
                            {[79, 32, 44, 68, 22].map(n => (
                                <img key={n} src={`https://randomuser.me/api/portraits/men/${n}.jpg`} className="w-6 h-6 sm:w-7 sm:h-7 rounded-full ring-2 ring-[#080810] object-cover" alt="" />
                            ))}
                        </div>
                        <span><strong className="text-white">2,400+</strong> companies</span>
                    </div>
                    <span className="hidden sm:block w-px h-4 bg-white/10" />
                    <div className="flex items-center gap-1">
                        <svg className="w-3.5 h-3.5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span><strong className="text-white">4.9/5</strong> rating</span>
                    </div>
                    <span className="hidden sm:block w-px h-4 bg-white/10" />
                    <span><strong className="text-white">60%</strong> faster hiring</span>
                </div>
            </div>

            {/* Logo strip */}
            <div className="relative z-10 mt-14 sm:mt-20 w-full max-w-4xl mx-auto px-2">
                <p className="text-xs text-gray-600 uppercase tracking-[.18em] mb-5 sm:mb-7">Trusted by fast-growing teams</p>
                <div className="flex flex-wrap justify-center gap-x-5 sm:gap-x-10 gap-y-3">
                    {["Stripe", "Vercel", "Linear", "Notion", "Figma", "Loom", "Rippling", "Deel"].map(n => (
                        <span key={n} className="text-gray-600 font-bold text-xs sm:text-sm hover:text-gray-300 transition-colors">{n}</span>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Hero