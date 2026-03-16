"use client";

import { Button } from "@/components/ui/button";
import { Check, Star, ShieldCheck, Users, Gift, ScrollText, ArrowRight, Play, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
    const scrollToPricing = () => {
        const element = document.getElementById("pricing");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const scrollToVideos = () => {
        const element = document.getElementById("videos");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section id="hero" className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-32 md:pt-32 pb-10 md:pb-16 overflow-hidden bg-white">
            {/* Subtle Background - Grounded & Premium */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 right-0 w-full lg:w-2/3 h-2/3 bg-blue-50/40 blur-[100px] lg:blur-[120px] rounded-full -translate-y-1/3 translate-x-1/4 lg:translate-x-1/3" />
                <div className="absolute bottom-0 left-0 w-full lg:w-1/2 h-1/2 bg-red-50/30 blur-[80px] lg:blur-[100px] rounded-full translate-y-1/3 -translate-x-1/4" />
            </div>

            <div className="container relative z-10 px-6 md:px-8 mx-auto">
                <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">

                    {/* Left: Content - Mobile Optimized Proper Alignment */}
                    <div className="lg:col-span-7 space-y-8 md:space-y-10 text-left">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 shadow-sm"
                        >
                            <div className="flex items-center gap-2">
                                <div className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </div>
                                <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.15em] text-primary">
                                    May Batch • Limited Seats Left
                                </span>
                            </div>
                        </motion.div>

                        <div className="space-y-6 md:space-y-8">
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 }}
                                className="text-[2.75rem] leading-[1.1] md:text-7xl xl:text-8xl font-black text-gray-900 tracking-[-0.04em]"
                            >
                                Transforming <br />
                                <span className="text-primary italic relative inline-block">
                                    Summer Break
                                    <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-2 text-accent/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                                        <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="transparent" />
                                    </svg>
                                </span> <br />
                                Into Skill Mastery.
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="space-y-5"
                            >
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-primary font-black uppercase tracking-wider text-xs md:text-sm border-l-4 border-accent pl-5 md:pl-6">
                                    <span>Phonics</span>
                                    <span className="text-gray-300">•</span>
                                    <span>Vedic Maths</span>
                                    <span className="text-gray-300">•</span>
                                    <span>Handwriting</span>
                                </div>
                                <p className="text-base md:text-xl text-gray-500 font-medium max-w-xl leading-relaxed">
                                    Join India's most results-driven skill camp. Live interactive classes, expert mentorship, and <span className="text-gray-950 font-bold">₹20,000 worth of courses</span> included FREE.
                                </p>
                            </motion.div>
                        </div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 md:pt-6"
                        >
                            <Button
                                size="lg"
                                onClick={scrollToPricing}
                                className="h-14 md:h-16 px-10 rounded-2xl bg-accent hover:bg-red-600 text-white font-black text-lg shadow-xl hover:shadow-[0_20px_40px_-10px_rgba(234,35,34,0.3)] transition-all duration-300 group"
                            >
                                Start Your Journey
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                            </Button>

                            <button
                                onClick={scrollToVideos}
                                className="flex items-center justify-center gap-3 px-6 h-14 md:h-16 rounded-2xl text-gray-600 hover:text-primary transition-all font-bold group"
                            >
                                <div className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-300">
                                    <Play className="w-4 h-4 fill-current ml-0.5" />
                                </div>
                                <span className="text-sm md:text-base">Watch The Experience</span>
                            </button>
                        </motion.div>

                        {/* Bottom Trust Indicators - Refined for Mobile */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-10 md:pt-12 border-t border-gray-100"
                        >
                            {[
                                { icon: ScrollText, text: "Curriculum Certified" },
                                { icon: ShieldCheck, text: "Child-Safe Space" },
                                { icon: Star, text: "5000+ Happy Kids" }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-2.5">
                                    <item.icon className="w-4 h-4 md:w-5 md:h-5 text-primary/30" />
                                    <span className="text-[10px] md:text-[11px] font-black uppercase tracking-[0.08em] text-gray-400">
                                        {item.text}
                                    </span>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Right: The Offer Block - Native App Mobile Look */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="lg:col-span-5 relative mt-10 lg:mt-0"
                    >
                        <div className="bg-white rounded-[40px] p-6 md:p-12 border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] ring-1 ring-gray-950/5 relative overflow-hidden group">
                            {/* Decorative Accent */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />

                            <div className="relative z-10 space-y-8 md:space-y-10">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                    <div className="space-y-1">
                                        <h3 className="text-2xl md:text-3xl font-black text-gray-900 tracking-tight leading-none uppercase italic">Summer Skills Pro</h3>
                                        <p className="text-[10px] md:text-[11px] font-bold text-gray-400 uppercase tracking-[0.2em] leading-none">Comprehensive Skill Suite 2024</p>
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 bg-accent/5 px-3 py-1.5 rounded-full border border-accent/10 w-fit">
                                        <Sparkles className="w-3.5 h-3.5 text-accent" />
                                        <span className="text-accent text-[9px] font-black uppercase tracking-widest leading-none">Premium Bundle</span>
                                    </div>
                                </div>

                                <div className="py-8 px-4 bg-gray-50/70 rounded-[2.5rem] border border-gray-100 flex flex-col items-center shadow-inner-soft">
                                    <span className="text-xs md:text-sm font-bold text-gray-400 line-through mb-1 opacity-50">Total Worth ₹20,000</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-6xl md:text-7xl font-black text-primary tracking-tighter italic">₹1,299</span>
                                        <span className="text-base md:text-lg font-black text-gray-400 italic">only</span>
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                                        <h4 className="text-[11px] md:text-xs font-black text-gray-400 uppercase tracking-widest">Global Curriculum</h4>
                                        <Check className="w-4 h-4 text-primary opacity-20" />
                                    </div>
                                    <div className="grid gap-4">
                                        {[
                                            "30 Days Expert Interaction",
                                            "Advanced Phonics Track",
                                            "Vedic Numeracy Mastery",
                                            "Free Bonus Resource Vault"
                                        ].map((feat, i) => (
                                            <div key={i} className="flex items-center gap-3.5">
                                                <div className="w-5 h-5 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                                                    <Check className="w-3 h-3" />
                                                </div>
                                                <span className="text-sm md:text-base font-bold text-gray-700">{feat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-5 pt-2">
                                    <Button
                                        className="w-full h-16 md:h-18 bg-gray-900 hover:bg-black text-white rounded-2xl md:rounded-3xl text-lg md:text-xl font-black shadow-xl transition-all duration-300 active:scale-95"
                                        onClick={scrollToPricing}
                                    >
                                        Reserve Enrollment
                                    </Button>

                                    <div className="flex justify-center">
                                        <div className="flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-red-50 border border-red-100">
                                            <span className="relative flex h-2 w-2">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                                            </span>
                                            <span className="text-[9px] md:text-[10px] text-accent font-black uppercase tracking-[0.2em] leading-none">
                                                ONLY 08 SEATS LEFT FOR MAY
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Stats Badge - Responsively Grounded */}
                        <div className="mt-8 lg:mt-0 lg:absolute lg:-bottom-8 lg:-left-8 flex justify-center lg:block">
                            <div className="inline-flex items-center gap-4 p-5 bg-white border border-gray-100 shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] rounded-[2rem] group-hover:scale-105 transition-transform">
                                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center">
                                    <Users className="w-5 h-5 text-primary" />
                                </div>
                                <div className="text-left">
                                    <p className="text-xs font-black text-gray-900 leading-none mb-1">5000+ Kids</p>
                                    <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest leading-none">Trusted Globally</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
