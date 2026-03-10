import React, { useEffect, useState } from 'react'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-[#080810]/95 backdrop-blur-md border-b border-white/5 shadow-xl shadow-black/20" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#" className="font-bold text-lg sm:text-xl text-white flex items-center gap-2 flex-shrink-0">
          <span className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-xs">🎙</span>
          <span className="text-blue-400">Interview</span>IQ
        </a>
        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-5 lg:gap-8 text-sm font-medium text-gray-400">
          {[["Home", "#hero"], ["How it Works", "#how-it-works"], ["Features", "#features"], ["Pricing", "#pricing"]].map(([l, h]) => (
            <a key={l} href={h} className="hover:text-white transition-colors whitespace-nowrap">{l}</a>
          ))}
        </div>
        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <button className="text-sm text-gray-400 hover:text-white transition-colors">Log in</button>
          <button className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-all hover:shadow-lg hover:shadow-blue-500/25 whitespace-nowrap">Try for free →</button>
        </div>
        {/* Mobile burger */}
        <button className="md:hidden p-2 text-gray-300 hover:text-white flex-shrink-0" onClick={() => setOpen(!open)}>
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#080810]/98 backdrop-blur-md border-b border-white/5 px-4 pb-5 pt-2 flex flex-col">
          {[["Home", "#hero"], ["How it Works", "#how-it-works"], ["Features", "#features"], ["Pricing", "#pricing"]].map(([l, h]) => (
            <a key={l} href={h} onClick={() => setOpen(false)} className="py-3 px-2 text-sm text-gray-300 hover:text-white border-b border-white/5 transition-colors">{l}</a>
          ))}
          <div className="flex gap-3 mt-4">
            <button className="flex-1 py-2.5 rounded-lg border border-white/10 text-white text-sm font-medium">Log in</button>
            <button className="flex-1 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold">Try for free</button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar