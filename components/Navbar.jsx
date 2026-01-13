"use client";
import { Home, User, Code, FolderGit2, Mail, Award } from "lucide-react";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [active, setActive] = useState("home");

    // Update active state on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = ["hero", "about", "skills", "projects", "contact"]; // 'hero' mapped to #top roughly
            // Simple logic: whichever section is closest to top
            // For now, we just link logic.
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navItems = [
        { id: "#", label: "Home", icon: Home },
        { id: "#about", label: "About", icon: User },
        { id: "#skills", label: "Skills", icon: Code },
        { id: "#projects", label: "Projects", icon: FolderGit2 },
        // { id: "#experience", label: "Experience", icon: Award }, // Added Award logic if needed, keeping simple matching image
        { id: "#contact", label: "Contact", icon: Mail },
    ];

    return (
        <div className="fixed top-6 left-0 w-full z-50 flex justify-center px-4">
            <nav className="bg-white/10 backdrop-blur-md border border-white/10 shadow-lg rounded-full px-6 py-3 flex items-center gap-6 md:gap-8">
                {navItems.map((item, index) => (
                    <a
                        key={index}
                        href={item.id}
                        onClick={() => setActive(item.label.toLowerCase())}
                        className="group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300 relative"
                    >
                        <item.icon size={20} className="group-hover:scale-110 transition-transform" />

                        {/* Desktop: Show Label with slide reveal effect or just static. User asked "use menu name with icon". */}
                        <span className="hidden md:block text-sm font-medium opacity-80 group-hover:opacity-100">
                            {item.label}
                        </span>

                        {/* Active Dot indicator (optional stylistic choice matching reference vibe) */}
                        {active === item.label.toLowerCase() && (
                            <span className="absolute -bottom-[-6px] left-1/2 -translate-x-1/2 w-1 h-1 bg-green-500 rounded-full md:hidden"></span>
                        )}
                    </a>
                ))}
            </nav>
        </div>
    );
}
