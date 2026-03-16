"use client";

import { Check, Star, Zap, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Pricing() {
    const commonFeatures = [
        "Expert Live Daily Interaction",
        "Certification of Mastery",
        "Lifetime Portal Dashboard Access",
        "All ₹20k Bonus Course Suite"
    ];

    return (
        <section id="pricing" className="py-10 md:py-32 bg-gray-50 relative overflow-hidden">
            <div className="container px-4 md:px-6">

                <div className="text-center space-y-6 mb-24 max-w-3xl mx-auto">
                    <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/10">
                        <Zap className="w-4 h-4 text-accent fill-current" />
                        <span className="text-[11px] font-bold text-accent uppercase tracking-widest italic">Early Bird Offer • Ending Soon</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                        Transparent Pricing. <br /> <span className="text-primary italic">Transformative Value.</span>
                    </h2>
                    <p className="max-w-[700px] text-gray-500 text-xl font-medium leading-relaxed mx-auto">
                        Choose the learning path that fits your child best. One-time payment, lifetime access to bonuses.
                    </p>
                </div>

                <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">

                    {/* Online Program Card */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col bg-white rounded-[40px] border border-gray-100 p-10 md:p-14 shadow-xl shadow-gray-200/50 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 bg-primary/5 text-primary text-[10px] font-bold px-8 py-3 rounded-bl-3xl uppercase tracking-widest border-l border-b border-primary/10">
                            Live Online
                        </div>

                        <div className="mb-12">
                            <h3 className="text-3xl font-bold text-gray-900 leading-none uppercase italic mb-2">The Hybrid Lab</h3>
                            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">Connect From Anywhere in India</p>
                        </div>

                        <div className="mb-12 p-8 bg-gray-50/70 rounded-3xl border border-gray-100 flex flex-col items-start gap-1">
                            <div className="text-lg font-bold text-gray-300 line-through mb-1">₹20,000</div>
                            <div className="flex items-baseline gap-2">
                                <span className="text-6xl font-black text-primary tracking-tighter italic">₹1,299</span>
                                <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Price</span>
                            </div>
                        </div>

                        <div className="flex-1 space-y-6 mb-12">
                            <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Program Inclusions</p>
                            <ul className="space-y-4">
                                {commonFeatures.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-4 text-base font-bold text-gray-700">
                                        <Check className="h-5 w-5 text-primary" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <Button className="w-full h-20 bg-primary hover:bg-indigo-700 text-white font-bold rounded-2xl text-xl shadow-lg transition-all">
                                Enroll in Online Batch
                            </Button>
                            <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> Batch Starts May 1</span>
                                <span>|</span>
                                <span className="text-accent">12 Seats Remaining</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Offline Center Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col bg-gray-900 rounded-[40px] p-10 md:p-14 shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold px-8 py-3 rounded-bl-3xl uppercase tracking-widest">
                            In-Person Center
                        </div>

                        <div className="mb-12">
                            <h3 className="text-3xl font-bold text-white leading-none uppercase italic mb-2">The Excellence Hub</h3>
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">In-Person Expert Mentorship</p>
                        </div>

                        <div className="mb-12 p-8 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-start gap-1">
                            <div className="text-lg font-bold text-gray-600 line-through mb-1">₹25,000</div>
                            <div className="flex items-baseline gap-2 text-white">
                                <span className="text-6xl font-black text-accent tracking-tighter italic">₹2,499</span>
                                <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Total Price</span>
                            </div>
                        </div>

                        <div className="flex-1 space-y-6 mb-12">
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest border-b border-white/5 pb-2">Premium Center Inclusions</p>
                            <ul className="space-y-4">
                                {commonFeatures.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-4 text-base font-bold text-gray-400">
                                        <Check className="h-5 w-5 text-accent" />
                                        {feature}
                                    </li>
                                ))}
                                <li className="flex items-center gap-4 text-base font-bold text-white">
                                    <Check className="h-5 w-5 text-accent" />
                                    Physical Course Workbooks
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <Button className="w-full h-20 bg-accent hover:bg-red-600 text-white font-bold rounded-2xl text-xl shadow-lg transition-all">
                                Book Center Tour
                            </Button>
                            <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                                <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" /> Narsaraopet Center</span>
                                <span>|</span>
                                <span className="text-red-500">Only 5 Seats Open</span>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
