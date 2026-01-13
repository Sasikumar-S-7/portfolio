"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function IntroTransition() {
    const [clicked, setClicked] = useState(false);
    const containerRef = useRef(null);
    const pathRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        // Initial State: Text visible, Path at bottom
        // We use standard GSAP to animate the 'd' attribute since the point count matches.
        // This avoids needing the MorphSVGPlugin which might not be licensed/present.
    }, []);

    const handleClick = () => {
        if (clicked) return; // Prevent double clicks
        setClicked(true);

        const tl = gsap.timeline({
            onComplete: () => {
                // After filling the screen, fade out the entire intro container to reveal the site
                gsap.to(containerRef.current, { opacity: 0, display: "none", duration: 0.8 });
            }
        });

        // Hide text
        tl.to(textRef.current, { opacity: 0, duration: 0.3, ease: "power2.in" });

        // Animate Path
        // Start: Flat at bottom (M 0 100 V 100 ...) already in SVG
        // Step 1: Halfway (M 0 100 V 50 Q 50 0 100 50 V 100 z)
        // Step 2: Full (M 0 100 V 0 Q 50 0 100 0 V 100 z)

        // Using attr: { d: ... } for compatibility
        tl.to(pathRef.current, {
            attr: { d: "M 0 100 V 50 Q 50 0 100 50 V 100 z" },
            duration: 0.8,
            ease: "power2.in"
        })
            .to(pathRef.current, {
                attr: { d: "M 0 100 V 0 Q 50 0 100 0 V 100 z" },
                duration: 0.8,
                ease: "power2.out"
            });
    };

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] bg-[#0e100f] flex items-center justify-center wrapper overflow-hidden">
            {/* Click Trigger Text */}
            <p
                ref={textRef}
                onClick={handleClick}
                className="fixed z-[101] text-[#fffce1] text-2xl md:text-4xl cursor-pointer font-bold animate-pulse hover:scale-110 transition-transform"
                style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
            >
                See Me
            </p>

            {/* SVG Layer */}
            <svg
                className="absolute inset-0 w-full h-full pointer-events-none transition-svg"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
            >
                <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="rgba(255, 255, 255, 1)" />
                        <stop offset="1" stopColor="rgba(57, 57, 57, 1)" />
                    </linearGradient>
                </defs>
                <path
                    ref={pathRef}
                    className="path"
                    fill="url(#grad)"
                    stroke="url(#grad)"
                    strokeWidth="2px"
                    vectorEffect="non-scaling-stroke"
                    d="M 0 100 V 100 Q 50 100 100 100 V 100 z"
                />
            </svg>
        </div>
    );
}
