import React from 'react'
import MarqueeRow from './MarqueeRow'

interface Testimonial {
    text: string;
    highlight: string;
    name: string;
    role: string;
    avatar: string;
}


const Testimonials = () => {

    const testimonials1: Testimonial[] = [
        { highlight: "#InterviewIQ", text: "We replaced our entire first-round process with this AI. Candidates get a consistent, fair experience and our time-to-hire dropped by 60%. Absolutely transformative.", name: "Sarah Mitchell", role: "Head of Talent at ScaleUp Labs", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
        { highlight: "#VoiceInterview", text: "The live voice interview feature is shockingly natural. Candidates forget they're talking to an AI. The objective scoring has removed so much bias from our process.", name: "David Kim", role: "VP Engineering at NovaTech", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
        { highlight: "#HireSmarter", text: "Custom question banks for each role plus real-time AI follow-ups — this is the hiring tool I didn't know I needed. Better hires in 3 months than in the past year.", name: "Priya Sharma", role: "Founder at Buildify", avatar: "https://randomuser.me/api/portraits/women/68.jpg" },
        { highlight: "#TalentIQ", text: "The objective scoring system is a game changer. No more gut-feel hiring. Every candidate gets scored on the same rubric and we see exactly where they excelled or struggled.", name: "James Okafor", role: "HR Director at Meridian Group", avatar: "https://randomuser.me/api/portraits/men/54.jpg" },
        { highlight: "#AIRecruiter", text: "Interviewed 200+ candidates in a week without a single recruiter involved at stage one. The AI asked better follow-ups than most of our interviewers do. Mind-blowing.", name: "Rachel Torres", role: "COO at HireForce", avatar: "https://randomuser.me/api/portraits/women/22.jpg" },
    ];

    const testimonials2: Testimonial[] = [
        { highlight: "#SmartScreening", text: "Our recruiters now only spend time on top-tier candidates. The AI does the heavy lifting — live interviews, scoring, shortlisting. We've cut hiring costs by 45% this quarter.", name: "Tom Nguyen", role: "Talent Acquisition Lead at Frontera", avatar: "https://randomuser.me/api/portraits/men/18.jpg" },
        { highlight: "#FairHiring", text: "Bias in hiring was a real problem for us. The objective scoring and blind evaluation features have genuinely leveled the playing field. Diversity in new hires is up 30%.", name: "Amara Diallo", role: "Chief People Officer at Equalis", avatar: "https://randomuser.me/api/portraits/women/56.jpg" },
        { highlight: "#InterviewAI", text: "We use it for both technical and soft-skill interviews. The voice analysis catches things humans miss — confidence, hesitation, clarity. The insights are extraordinary.", name: "Marcus Chen", role: "CTO at Stackbridge", avatar: "https://randomuser.me/api/portraits/men/25.jpg" },
        { highlight: "#HireBot", text: "Candidates love it too. They say it feels less stressful than a human panel. The instant feedback report they receive after is a huge differentiator for our employer brand.", name: "Sofia Patel", role: "Employer Brand Manager at Luminary", avatar: "https://randomuser.me/api/portraits/women/73.jpg" },
        { highlight: "#TalentFlow", text: "We integrated it with our ATS in under an hour. Now every screened candidate has a structured report attached automatically. The time savings alone justify the cost.", name: "Kevin Walsh", role: "Recruiting Manager at DataForge", avatar: "https://randomuser.me/api/portraits/men/14.jpg" },
    ];

    return (
        <section className="py-16 sm:py-24 lg:py-28 ">
            <div className="text-center  mb-10 sm:mb-12 px-4 sm:px-6">
                <p className="text-blue-400 text-xs sm:text-sm font-semibold uppercase tracking-widest mb-3">Wall of Love</p>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Hiring teams <span className="gradient-text">love InterviewIQ</span></h2>
                <p className="text-gray-400 max-w-xl mx-auto text-sm sm:text-base">Real results from real recruiting and HR teams around the world.</p>
            </div>
            <div className="overflow-hidden space-y-4">
                <MarqueeRow items={testimonials1} />
                <MarqueeRow items={testimonials2} reverse />
            </div>
        </section>

    )
}

export default Testimonials