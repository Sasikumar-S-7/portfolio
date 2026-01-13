"use client";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function About() {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.from(sectionRef.current.children, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            opacity: 0,
            y: 50,
            stagger: 0.2,
            duration: 1
        });
    }, []);

    return (
        <section id="about" ref={sectionRef} className="py-20 px-6 bg-[#0e100f]">
            <div className="container mx-auto">

                {/* Header Section */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 inline-block pb-2 border-b-4 border-[#06B6D4]">
                        About Me
                    </h2>
                    <p className="max-w-3xl mx-auto text-gray-400 leading-relaxed text-lg">
                        I am a passionate Full Stack Developer specializing in React.js, Next.js,
                        PHP, WordPress, Magento 2, and automation-based web solutions. I actively
                        seek challenging opportunities to improve my development skills and
                        contribute to forward-thinking organizations with dedication and
                        consistency.
                    </p>
                </div>

                {/* Education Section Header */}
                <div className="flex items-center gap-2 mb-8">
                    <GraduationCap className="text-purple-500" size={28} />
                    <h3 className="text-2xl font-bold text-white">Education</h3>
                </div>

                {/* Education Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Card 1: Bachelor */}
                    <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">Bachelor of Computer Science</h4>
                                <p className="text-gray-400 text-sm">Mahendra Arts & Science College, Namakkal</p>
                            </div>
                            <div className="bg-gray-800 text-xs px-3 py-1 rounded-md text-gray-300">
                                Completed
                            </div>
                        </div>

                        <div className="flex items-center gap-6 mt-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} />
                                <span>2020 - 2023</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={14} />
                                <span>Namakkal, India</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: HSC */}
                    <div className="bg-[#1a1a1a] border border-gray-800 rounded-2xl p-8 hover:border-purple-500/50 transition-colors group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h4 className="text-xl font-bold text-white mb-1 group-hover:text-purple-400 transition-colors">HSC</h4>
                                <p className="text-gray-400 text-sm">Govt Boys Hr Secondary School, Salem</p>
                            </div>
                            <div className="bg-gray-800 text-xs px-3 py-1 rounded-md text-gray-300">
                                Completed
                            </div>
                        </div>

                        <div className="flex items-center gap-6 mt-6 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <Calendar size={14} />
                                <span>2019 - 2020</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin size={14} />
                                <span>Salem, India</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
