"use client";
import { useEffect, useState } from "react";
import { Github, Linkedin, FileText } from "lucide-react";

export default function FooterData() {
    const [time, setTime] = useState("");

    useEffect(() => {
        // Update time every second
        const interval = setInterval(() => {
            const now = new Date();
            setTime(now.toLocaleTimeString("en-US", { hour12: true, hour: "2-digit", minute: "2-digit", second: "2-digit" }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full z-30 mt-10 md:mt-0 pb-10 md:pb-0 md:absolute md:bottom-10 md:left-0 text-sm text-gray-400 font-mono">
            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-6 md:gap-0 justify-between items-center md:items-end">

                {/* Left: Time & Location */}
                <div className="flex flex-col gap-1 text-center md:text-left">
                    <span className="text-white text-lg font-bold tracking-widest">{time || "00:00:00 PM"}</span>
                    <span className="text-xs uppercase tracking-wide opacity-70">GMT + 5:30 • Bengaluru, India</span>
                </div>

                {/* Right: Social & Resume Buttons */}
                <div className="flex gap-4">
                    <a href="https://github.com/Sasikumar-S-7/" target="_blank" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:text-white transition-all">
                        <Github size={16} />
                        <span>Github</span>
                    </a>
                    <a href="https://www.linkedin.com/in/sasikumar-senthil/" target="_blank" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:text-white transition-all">
                        <Linkedin size={16} />
                        <span>Linkedin</span>
                    </a>
                    <a href="/Sasikumar S - Resume - ED.pdf" target="_blank" className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 hover:text-white transition-all">
                        <FileText size={16} />
                        <span>Resume</span>
                    </a>
                </div>

            </div>
        </div>
    );
}
