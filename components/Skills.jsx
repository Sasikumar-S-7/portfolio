"use client";
import { skills } from "@/data/skills";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

export default function Skills() {
    const containerRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(".skill-item",
                { opacity: 0, y: 20, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: "back.out(1.2)",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="skills" ref={containerRef} className="py-20 px-6 relative overflow-hidden bg-[#0c0c0c]">

            <div className="container mx-auto relative z-10 flex flex-col items-center justify-center">

                {/* Background Watermark */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[8rem] md:text-[12rem] font-bold text-white/5 whitespace-nowrap select-none pointer-events-none z-0">
                    SKILLS
                </div>

                {/* Foreground Title */}
                <div className="text-center mb-16 relative z-10">
                    <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 inline-block pb-2 border-b-4 border-[#06B6D4]">
                        Skills
                    </h2>
                    <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mt-4">
                        I Constantly Try To Improve
                    </p>
                </div>

                {/* Skills Grid/Flex */}
                <div className="flex flex-wrap justify-center gap-4 max-w-5xl">
                    {skills.map((skill, i) => (
                        <div
                            key={i}
                            className="skill-item flex items-center gap-3 px-6 py-3 bg-[#111] border border-gray-800 rounded-full hover:border-gray-600 hover:bg-[#1a1a1a] transition-all duration-300 cursor-default group"
                        >
                            <div className="opacity-70 group-hover:opacity-100 transition-opacity">
                                {skill.icon}
                            </div>
                            <span className="text-sm font-medium text-gray-400 group-hover:text-white transition-colors">
                                {skill.name}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
