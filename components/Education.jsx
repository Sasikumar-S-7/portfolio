"use client";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

export default function Education() {
    const sectionRef = useRef(null);

    useEffect(() => {
        gsap.from(sectionRef.current, {
            scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 80%",
            },
            opacity: 0,
            y: 50,
            duration: 1
        });
    }, []);

    return (
        <section ref={sectionRef} className="py-20 px-6">
            <div className="container mx-auto">
                <h2 className="text-4xl font-bold mb-8">Education</h2>

                <div className="space-y-6">
                    <div className="border border-gray-800 p-6 rounded-xl hover:border-gray-600 transition-colors">
                        <h3 className="text-xl font-semibold">Bachelor of Computer Science</h3>
                        <p className="text-gray-400">Mahendra Arts & Science College, Namakkal</p>
                        <p className="text-gray-500">2020 - 2023</p>
                    </div>

                    <div className="border border-gray-800 p-6 rounded-xl hover:border-gray-600 transition-colors">
                        <h3 className="text-xl font-semibold">HSC</h3>
                        <p className="text-gray-400">Govt Boys Hr Secondary School, Salem</p>
                        <p className="text-gray-500">2019 - 2020</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
