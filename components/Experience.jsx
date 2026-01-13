"use client";
import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp, Code2, Database } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const experiences = [
    {
        id: "saishishir",
        company: "SAISHISHIR TOURS LLP",
        role: "Web Developer",
        period: "June 2024 - Present",
        location: "Bengaluru, India",
        logoChar: "S",
        logoColor: "bg-blue-600",
        metrics: [
            { label: "CMS", value: "Wordpress", icon: <CheckCircle2 size={16} /> },
            { label: "Tech Stack", value: "React & Next.js", icon: <TrendingUp size={16} /> },
            { label: "Automation", value: "Make.com", icon: <Code2 size={16} /> }
        ],
        achievements: [
            "Manage and update saishishirtours.in using Elementor & BA Book Everything plugin.",
            "Integrated OTP verification for secure itinerary PDF downloads and automated WhatsApp sharing.",
            "Handled GoDaddy DNS, Hostinger hosting, subdomains, and FTP deployments.",
            "Built responsive web projects using React.js and Next.js with API integrations.",
            "Integrated WhatsApp API for inquiries, automated messages, and CRM lead redirection.",
            "Implemented On-Page SEO using to boost organic reach.",
            "Automated lead workflows on Make.com (emails, push notifications, lead capture).",
            "Connected websites with CRMs like Zoho, Sell.Do, TeleCRM, GHL for efficient lead management."
        ]
    },
    {
        id: "dalztek",
        company: "Dalztek Online Services",
        role: "Web Developer",
        period: "June 2023 - June 2024",
        location: "Bengaluru, India",
        logoChar: "D",
        logoColor: "bg-purple-600",
        metrics: [
            { label: "E-Commerce", value: "Magento 2", icon: <Briefcase size={16} /> },
            { label: "Backend", value: "PHP/MySQL", icon: <Database size={16} /> },
            { label: "Frontend", value: "React.js", icon: <Code2 size={16} /> }
        ],
        achievements: [
            "Contributed to the company website and multiple client projects as part of the development team.",
            "Experienced in WordPress and Magento 2, including custom themes, modules, and backend admin handling.",
            "Built and customized WordPress e-commerce websites with tailored designs and features.",
            "Developed static, dynamic, and e-commerce sites using Bootstrap 5 and React.js with responsive UI.",
            "Skilled in PHP and MySQL for backend development and database management.",
            "Intermediate experience with Python Flask and MongoDB, including backend scripts and NoSQL operations.",
            "Strong team player with effective collaboration and project coordination skills."
        ]
    }
];

export default function Experience() {
    const [activeTab, setActiveTab] = useState(experiences[0].id);
    const containerRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        if (contentRef.current) {
            gsap.fromTo(
                contentRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
            );
        }
    }, [activeTab]);

    const activeData = experiences.find((exp) => exp.id === activeTab);

    return (
        <section id="experience" ref={containerRef} className="py-20 px-6 bg-[#0e100f] text-white">
            <div className="container mx-auto max-w-5xl">

                {/* Section Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 inline-block pb-2 border-b-4 border-[#06B6D4]">
                        Experience
                    </h2>
                    <p className="text-gray-400">My professional journey in software development and engineering.</p>
                </div>

                {/* Custom Tabs */}
                <div className="flex flex-wrap justify-center gap-4 mb-8">
                    {experiences.map((exp) => {
                        const isActive = activeTab === exp.id;
                        return (
                            <button
                                key={exp.id}
                                onClick={() => setActiveTab(exp.id)}
                                className={`flex items-center gap-3 px-6 py-3 rounded-lg border transition-all duration-300 ${isActive
                                    ? "bg-[#0A2F4F] border-[#1C4E75] text-white"
                                    : "bg-[#1a1a1a] border-gray-800 text-gray-400 hover:bg-[#222]"
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded flex items-center justify-center font-bold text-xs ${isActive ? "bg-blue-500 text-white" : "bg-gray-700"}`}>
                                    {exp.logoChar}
                                </div>
                                <span className="font-medium text-sm">{exp.company}</span>
                            </button>
                        )
                    })}
                </div>

                {/* Activity Card */}
                <div ref={contentRef} className="bg-[#0f151a] border border-gray-800 rounded-2xl p-6 md:p-10 relative shadow-2xl">

                    {/* Card Header area */}
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-8">
                        <div className="w-16 h-16 rounded-xl bg-white flex items-center justify-center overflow-hidden shrink-0">
                            {/* Placeholder Logo */}
                            <span className={`text-2xl font-bold ${activeData.id === 'saishishir' ? 'text-blue-600' : 'text-purple-600'}`}>
                                {activeData.logoChar}
                            </span>
                        </div>

                        <div className="flex-1 w-full">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
                                <div className="flex items-center gap-3">
                                    <span className="bg-gray-800 text-gray-300 text-xs font-medium px-2.5 py-0.5 rounded">Full-time</span>
                                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                                        <Calendar size={12} />
                                        <span>{activeData.period}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-gray-400 text-xs">
                                        <MapPin size={12} />
                                        <span>{activeData.location}</span>
                                    </div>
                                </div>

                                {/* Optional status indicator */}
                                <div className="hidden md:block w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                            </div>

                            <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">{activeData.role}</h3>
                            <p className="text-gray-400 text-lg">{activeData.company}</p>
                        </div>
                    </div>

                    {/* Key Metrics Section */}
                    <div className="mb-8">
                        <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Key Highlights</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {activeData.metrics.map((metric, i) => (
                                <div key={i} className="bg-[#161b22] border border-gray-800 rounded-lg p-4 flex items-center gap-4">
                                    <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                                        {metric.icon}
                                    </div>
                                    <div>
                                        <div className="text-lg font-bold text-white">{metric.value}</div>
                                        <div className="text-xs text-gray-500">{metric.label}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Key Achievements List */}
                    <div>
                        <h4 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">Key Achievements</h4>
                        <ul className="space-y-3">
                            {activeData.achievements.map((item, idx) => (
                                <li key={idx} className="flex items-start gap-3 group">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:scale-125 transition-transform shrink-0" />
                                    <p className="text-gray-300 text-sm leading-relaxed group-hover:text-white transition-colors">
                                        {item}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

            </div>
        </section>
    );
}
