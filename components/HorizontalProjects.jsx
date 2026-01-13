"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Link, ExternalLink } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: "Saishishir Tours",
        desc: "Sai Shishir Tours is a WordPress-based travel website built to showcase and manage domestic and international tour packages. It uses the Go Wilds theme for a modern, responsive design and the powerful BA Book Everything plugin for tour listings, filtering, and bookings.",
        tags: ["Wordpress", "Elementor", "WooCommerce", "Books Everything", "Contact Form 7"],
        imgColor: "bg-[#3B82F6]", // Blue header color
        link: "https://saishishirtours.in/",
        image: "/project-mockup-images/1.png"
    },
    {
        title: "INTL Saishishir Tours",
        desc: "Mytrip by Sai Shishir Tours is designed exclusively for marketing promotions, serving as a highconversion Google Ads landing pages. Built with Next.js App Router, it features a responsive UI/UX and seamless API integration for a Smooth user experience.",
        tags: ["React", "Node.js", "Next.js", "Bootstrap", "API"],
        imgColor: "bg-[#3B82F6]",
        link: "https://mytrip.saishishirtours.in/",
        image: "/project-mockup-images/2.png"
    },
    {
        title: "My Portfolio Website",
        desc: "A modern developer portfolio built with Next.js, Tailwind CSS and GSAP animations.",
        tags: ["Next.js", "Tailwind", "GSAP", "React"],
        imgColor: "bg-[#3B82F6]",
        link: "#",
        image: "/project-mockup-images/7.png"
    },
    {
        title: "GS Silk Saree",
        desc: "GS Silk Saree is an e-commerce website for saree sales, built using WooCommerce, Contact Form, and Elementor, focusing on a beautiful UI/UX experience. It features drag-and-drop page building, easy product management, and customer inquiry forms for a seamless shopping journey.",
        tags: ["Wordpress", "Elementor", "WooCommerce", "Contact Form 7"],
        imgColor: "bg-[#3B82F6]",
        link: "https://gssilksaree.com/",
        image: "/project-mockup-images/4.png"
    },
    {
        title: "Winner PVC",
        desc: "Winner PVC's site gets a tech boost with WPBakery Page Builder for easy design and WPForms Lite for seamless form creation, enhancing user engagement. Together, they create a sleek, responsive platform, elevating Winner PVC's online presence.",
        tags: ["Wordpress", "Elementor", "WooCommerce", "Contact Form 7"],
        imgColor: "bg-[#3B82F6]",
        link: "https://winnerpvc.com/",
        image: "/project-mockup-images/5.png"
    },
    {
        title: "Soft Silkz",
        desc: "Soft Silkz, a premier saree manufacturing and online shopping destination, leverages WooCommerce for seamless transactions and Elementor for captivating website design. With these plugins, it offers a user-friendly interface, enhancing the saree shopping experience for customers worldwide.",
        tags: ["Wordpress", "Elementor", "WooCommerce", "Contact Form 7"],
        imgColor: "bg-[#3B82F6]",
        link: "https://softsilkz.com/",
        image: "/project-mockup-images/9.png"
    },
    {
        title: "Dalztek IT Company Services Pvt. Ltd.",
        desc: "Dalztek IT Company Services Pvt. Ltd. utilizes WordPress as the foundation for its website, integrating essential plugins such as Page Layer for dynamic page layouts and Contact Form for seamless communication. Additionally, jQuery enhances user interactivity, ensuring a smooth and engaging browsing experience.",
        tags: ["Wordpress", "Elementor", "WooCommerce", "Contact Form 7"],
        imgColor: "bg-[#3B82F6]",
        image: "/project-mockup-images/8.png",
        link: "https://dalztek.com/",
      
    },
    {
        title: "St. Pius Church",
        desc: "St. Pius Church’s website is being developed using Next.js and Bootstrap 5. The project is still in progress, and I’m currently working on building a responsive, modern, and user-friendly interface.",
        tags: ["Next.js", "Bootstrap", "React"],
        imgColor: "bg-[#3B82F6]",
        link: "https://stpiuschurch.netlify.app/",
        image: "/project-mockup-images/6.png",
        isOngoing: true
    },
     {
        title: "Pluto Interior",
        desc: "Pluto Interior is an interior products website built on WordPress using Elementor for easy, visually appealing page design. It includes a simple Contact Form for customer inquiries, offering a smooth and user-friendly browsing experience.",
        tags: ["Wordpress", "Elementor", "Contact Form 7"],
        imgColor: "bg-[#3B82F6]",
        link: "https://plutointerior.com/",
        image: "/project-mockup-images/3.png",
        isOngoing: true
    },
    {
        title: "Personal Projects",
        desc: "Pluto Interior is an interior products website built on WordPress using Elementor for easy, visually appealing page design. It includes a simple Contact Form for customer inquiries, offering a smooth and user-friendly browsing experience.",
        tags: ["Next js", "My SQL", "PHP"],
        imgColor: "bg-[#3B82F6]",
        link: "#",
        image: "/project-mockup-images/10.png",
        isOngoing: true
    },


];

export default function HorizontalProjects() {
    const container = useRef(null);
    const scrollContainer = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const sections = gsap.utils.toArray(".project-card");
            // Calculate width: total cards width + gaps
            // If cards are fixed width, we can calc total width easily
            // But getting scrollWidth is safer
            const totalWidth = scrollContainer.current.scrollWidth;
            const windowWidth = window.innerWidth;

            // Amount to scroll = total content width - text width + padding
            // We want to scroll until the last card is fully visible + some padding

            gsap.to(sections, {
                xPercent: -100 * (sections.length - 1),
                ease: "none",
                scrollTrigger: {
                    trigger: container.current,
                    pin: true,
                    scrub: 1,
                    // snap: 1 / (sections.length - 1),
                    end: "+=3000",
                },
            });
        }, container);

        return () => ctx.revert();
    }, []);

    return (
        <section id="projects" ref={container} className="relative h-screen w-full overflow-hidden bg-[#0e100f] flex flex-col justify-center py-20">

            <div className="container mx-auto px-6 md:px-12 mb-12 flex-none">
                <h2 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500 inline-block pb-2 border-b-4 border-[#06B6D4] mb-2">
                    Featured Projects
                </h2>
                <p className="text-gray-400">Scroll down to explore &rarr;</p>
            </div>

            <div ref={scrollContainer} className="flex gap-8 px-6 md:px-12 w-fit">
                {projects.map((project, i) => (
                    <div
                        key={i}
                        className="project-card flex-shrink-0 w-[90vw] md:w-[450px] bg-[#1a1a1a] border border-gray-800 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 group flex flex-col"
                    >
                        {/* Image Header Area */}
                        <div className={`h-60 ${project.imgColor} relative flex items-center justify-center p-6 group-hover:brightness-110 transition-all`}>
                            {/* Mockup / Image Placeholder */}
                            {project.image ? (
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover rounded-lg shadow-md" />
                            ) : (
                                <div className="w-full h-full bg-white/10 rounded-lg backdrop-blur-sm border border-white/20 flex items-center justify-center text-white/50 text-sm">
                                    Mockup Image
                                </div>
                            )}

                            {/* Ongoing Tag */}
                            {project.isOngoing && (
                                <div className="absolute bottom-4 right-4 bg-amber-500/90 text-black text-[10px] font-bold px-3 py-1 rounded-full shadow-lg backdrop-blur-sm z-10 uppercase tracking-widest border border-amber-400">
                                    Ongoing
                                </div>
                            )}
                        </div>

                        {/* Content Body */}
                        <div className="p-8 flex-1 flex flex-col">
                            <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                                {project.title}
                            </h3>

                            <p className="text-gray-400 text-sm leading-relaxed flex-1">
                                {project.desc}
                            </p>

                            {/* Tags */}
                            <div className="flex flex-wrap gap-2 mb-8">
                                {project.tags.map((tag, idx) => (
                                    <span key={idx} className="bg-[#111] text-gray-400 text-xs px-3 py-1 rounded-full border border-gray-800">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            {/* Buttons */}
                            <a href={project.link} className="inline-flex items-center gap-2 self-start px-4 py-2 border border-gray-700 rounded-lg hover:bg-gray-800 hover:text-white transition-colors text-sm text-gray-300">
                                <Link size={16} />
                                Live Demo
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
