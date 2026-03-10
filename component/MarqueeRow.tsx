import React from 'react'
import TestimonialCard from './TestimonialCard';

interface Testimonial {
  text: string;
  highlight: string;
  name: string;
  role: string;
  avatar: string;
}

const MarqueeRow =({ items, reverse=false }: { items: Testimonial[]; reverse?: boolean })=>{
  return (
  <div className="relative overflow-hidden py-2">
      <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none" style={{background:"linear-gradient(to right,#080810,transparent)"}}/>
      <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 pointer-events-none" style={{background:"linear-gradient(to left,#080810,transparent)"}}/>
      <div className={`flex ${reverse?"animate-marquee-rev":"animate-marquee"}`} style={{width:"max-content"}}>
        {[...items,...items,...items].map((t,i)=><TestimonialCard key={i} t={t}/>)}
      </div>
    </div>
  )
}

export default MarqueeRow