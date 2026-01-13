"use client";
import { useState, useEffect } from "react";
import gsap from "gsap";
import { MapPin, Phone } from "lucide-react";
import ScrollTrigger from "gsap/ScrollTrigger";

export default function Contact() {
    const [result, setResult] = useState("");

    useEffect(() => {
        gsap.from(".contact-content", {
            scrollTrigger: { trigger: "#contact", start: "top 80%" },
            y: 50, opacity: 0, duration: 1
        });
    }, []);

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "c0349c0f-908f-4bd0-952f-77e4a2a766a1");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            setResult(data.message);
        }
    };

    return (
        <section id="contact" className="py-20 px-6 bg-[#0e100f] text-white">
            <div className="container mx-auto max-w-6xl">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

                    {/* Left Column: text & Info */}
                    <div className="flex flex-col justify-between">
                        <div>
                            <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-12">
                                let's do something <br />
                                <span className="text-white">awesome</span>
                            </h2>

                            <div className="space-y-8">
                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-2 bg-gray-900 rounded-lg border border-gray-800">
                                        <MapPin className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold">Address</h4>
                                        <p className="text-gray-400 mt-1">Bengaluru, India.</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="mt-1 p-2 bg-gray-900 rounded-lg border border-gray-800">
                                        <Phone className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold">Phone & Email</h4>
                                        <p className="text-gray-400 mt-1">+91 9025026409</p>
                                        <p className="text-gray-400">sasikumarsenthil.ss@gmail.com</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 text-green-500 text-sm font-medium">
                            Copyright © 2026 Sasikumar Senthil. All rights reserved.
                        </div>
                    </div>

                    {/* Right Column: Component Form */}
                    <div>
                        <h3 className="text-2xl font-medium mb-8 text-gray-200">
                            Hey, how about we catch up over coffee and have a chat?
                        </h3>

                        <form onSubmit={onSubmit} className="space-y-6">

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Full Name*</label>
                                <input
                                    name="name"
                                    type="text"
                                    className="w-full bg-transparent border border-gray-700 rounded-lg p-4 focus:border-white focus:outline-none transition-colors"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Email*</label>
                                <input
                                    name="email"
                                    type="email"
                                    className="w-full bg-transparent border border-gray-700 rounded-lg p-4 focus:border-white focus:outline-none transition-colors"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Mobile*</label>
                                <input
                                    name="mobile"
                                    type="tel"
                                    className="w-full bg-transparent border border-gray-700 rounded-lg p-4 focus:border-white focus:outline-none transition-colors"
                                    required
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm text-gray-400">Write Project Details*</label>
                                <textarea
                                    name="message"
                                    className="w-full bg-transparent border border-gray-700 rounded-lg p-4 h-32 focus:border-white focus:outline-none transition-colors resize-none"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                className="bg-white text-black font-bold py-4 px-8 rounded-xl hover:bg-gray-200 transition-colors w-full md:w-auto"
                            >
                                Send Message
                            </button>
                        </form>

                        <p className={`mt-4 ${result.includes("Success") ? "text-green-400" : "text-gray-400"}`}>{result}</p>
                    </div>

                </div>
            </div>
        </section>
    );
}
