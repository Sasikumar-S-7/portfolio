"use client";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import { Facebook, Linkedin, Twitter, MessageCircle, ArrowRight } from "lucide-react";
import FooterData from "./FooterData";

export default function Hero() {
    const container = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Text Reveal
            gsap.from(".hero-text", { y: 100, opacity: 0, stagger: 0.1, duration: 1, ease: "power3.out", delay: 0.5 });
            // Image Reveal
            gsap.from(".hero-img", { scale: 0.8, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5 });
            // Socials Reveal
            gsap.from(".social-icon", { x: 50, opacity: 0, stagger: 0.1, duration: 0.8, delay: 1 });
            // Marquee
            gsap.to(".marquee-text", { xPercent: -50, repeat: -1, duration: 10, ease: "linear" });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={container} className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#0e100f] text-white pt-32 md:pt-0">

            {/* Main Content Grid */}
            <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">

                {/* Left Column: Text */}
                <div className="space-y-6 md:space-y-8 relative">

                    {/* Curly Arrow (Decorative) */}
                    <div className="absolute -top-16 -left-10 md:-left-20 hidden md:block opacity-80">
                        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" className="rotate-12">
                            <path d="M20 80 Q 50 10 90 40 L 85 30 M 90 40 L 80 45" />
                        </svg>
                    </div>

                    <p className="hero-text text-xl text-[#22c55e] font-medium tracking-wide">Hi There,</p>

                    <div className="space-y-2">
                        <h1 className="hero-text text-5xl md:text-7xl font-bold leading-tight">
                            I am <span className="relative inline-block text-white">Sasikumar
                                <span className="absolute -top-4 -right-4 text-[#22c55e] text-6xl">.</span>
                            </span>
                        </h1>
                        <h2 className="hero-text text-4xl md:text-6xl font-bold text-gray-400">
                            Full Stack Developer
                        </h2>
                    </div>

                    <p className="hero-text text-gray-400 max-w-lg text-lg leading-relaxed">
                        My passion for design, code, and web interaction fuels my journey in the web design realm.
                        I build scalable, responsive, and automation-driven web applications.
                    </p>

                    <div className="hero-text pt-4">
                        <a href="#projects" className="inline-flex items-center gap-3 px-8 py-4 bg-transparent border border-gray-700 rounded-xl hover:bg-[#22c55e] hover:border-[#22c55e] hover:text-black transition-all duration-300 group">
                            See Work
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>

                </div>

                {/* Right Column: Image */}
                <div className="flex justify-center md:justify-end relative">
                    <div className="hero-img relative w-full max-w-md aspect-square rounded-2xl overflow-hidden border border-gray-800 bg-gray-900/50 backdrop-blur-sm">
                        {/* Placeholder for Profile Image */}
                        <div className="absolute inset-0 flex items-center justify-center text-gray-600">
                            <span className="text-xl"></span>
                        </div>
                        {/* Optional: Actual Image Tag if user provides one */}
                        <img src="/profile.jpeg" alt="Sasikumar" className="w-full h-full object-cover grayscale shadow-2xl hover:grayscale-0 hover:shadow-lg transition-all duration-500 ease-in-out" />

                        {/* Decorative Glow */}
                        <div className="absolute -inset-4 bg-[#22c55e] opacity-10 blur-3xl rounded-full -z-10"></div>
                    </div>
                </div>

            </div>

            {/* Right Sidebar: Social Icons */}
            <div className="hidden md:flex flex-col gap-6 fixed right-8 top-1/2 -translate-y-1/2 z-20">
                {[Facebook, Linkedin, Twitter, MessageCircle].map((Icon, i) => (
                    <a key={i} href="#" className="social-icon p-3 bg-gray-900/50 border border-gray-800 rounded-lg hover:bg-[#22c55e] hover:text-black hover:border-[#22c55e] transition-all duration-300">
                        <Icon size={20} />
                    </a>
                ))}
            </div>

            {/* Bottom Marquee (Low Opacity Background) */}
            <div className="absolute bottom-10 left-0 w-full overflow-hidden opacity-5 pointer-events-none whitespace-nowrap z-0">
                <div className="marquee-text inline-flex gap-8 text-[8rem] font-bold uppercase leading-none text-white/10">
                    <span>Creative Full Stack Developer + Creative Full Stack Developer + Creative Full Stack Developer + </span>
                </div>
            </div>

            {/* Footer Info (Time & Socials) */}
            <FooterData />

        </section>
    );
}
