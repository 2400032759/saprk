"use client";

import { motion } from "framer-motion";
import { Gift, Star, Zap, Library, Lock, CheckCircle2 } from "lucide-react";

const bonuses = [
    {
        name: "Phonics Video Vault",
        price: "₹4,999",
        description: "40+ recorded modules covering every sound combination in English.",
        track: "Reading Track"
    },
    {
        name: "Spelling Rule Logic",
        price: "₹3,999",
        description: "Our proprietary logic for mastering complex spelling patterns without memorization.",
        track: "Logic Track"
    },
    {
        name: "Handwriting Guide",
        price: "₹3,499",
        description: "Step-by-step printable worksheet sets designed by child psychologists.",
        track: "Foundation Track"
    },
    {
        name: "Brain Booster Kit",
        price: "₹4,500",
        description: "A series of logic puzzles and aptitude workouts for cognitive growth.",
        track: "Cognitive Track"
    }
];

export default function Bonus() {
    return (
        <section className="py-10 md:py-32 bg-gray-50 relative overflow-hidden">
            {/* Background Decor - Minimalist */}
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />

            <div className="container px-4 md:px-6 relative z-10">

                {/* Section Header */}
                <div className="text-center space-y-6 mb-24 max-w-4xl mx-auto">
                    <div className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-accent/5 border border-accent/10">
                        <Gift className="w-4 h-4 text-accent" />
                        <span className="text-[11px] font-bold text-accent uppercase tracking-widest">Lifetime Bonus Bundle</span>
                    </div>
                    <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                        Accelerate Progress with <br /> <span className="text-primary italic">₹20,000 Premium Bonuses.</span>
                    </h2>
                    <p className="text-xl text-gray-500 font-medium leading-relaxed max-w-2xl mx-auto">
                        Lifetime access to our complete digital learning library, included absolutely free when you enroll in the May batch.
                    </p>
                </div>

                {/* Bonus Grid - Properly Aligned Card System */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {bonuses.map((bonus, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="h-full bg-white rounded-3xl p-10 border border-gray-100 flex flex-col gap-8 hover:shadow-xl transition-all duration-500 group">
                                <div className="flex justify-between items-start">
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary transition-all duration-500 group-hover:bg-primary group-hover:text-white">
                                        <Zap className="w-6 h-6 fill-current" />
                                    </div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary/40">{bonus.track}</span>
                                </div>

                                <div className="space-y-3 flex-1">
                                    <h3 className="text-xl font-black text-gray-950 leading-tight italic uppercase tracking-tight">{bonus.name}</h3>
                                    <p className="text-sm text-gray-500 font-medium leading-relaxed">
                                        {bonus.description}
                                    </p>
                                </div>

                                <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Value</span>
                                        <span className="text-sm font-black text-gray-400/50 line-through leading-none">{bonus.price}</span>
                                    </div>
                                    <div className="text-[11px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100">
                                        <motion.div
                                            animate={{ scale: [1, 1.2, 1] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                        >
                                            <CheckCircle2 className="w-3.5 h-3.5" />
                                        </motion.div>
                                        Unlocked Access
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Total Value Summary - Grounded & Pro */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 p-10 bg-white border border-gray-100 rounded-[32px] shadow-lg flex flex-col md:flex-row items-center justify-between gap-10"
                >
                    <div className="flex items-center gap-8">
                        <div className="w-20 h-20 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                            <Star className="w-10 h-10 fill-current opacity-20" />
                        </div>
                        <div className="space-y-2 text-center md:text-left">
                            <h4 className="text-2xl font-bold text-gray-900 italic">Complete Digital Ecosystem</h4>
                            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                                {["Lifetime Validity", "Printable Assets", "Portal Support"].map((item, i) => (
                                    <div key={i} className="flex items-center gap-2 text-sm font-bold text-gray-500">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col items-center md:items-end border-l-0 md:border-l-2 border-gray-100 md:pl-12">
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Savings</span>
                        <div className="text-5xl font-black text-gray-950 tracking-tighter">₹20,000+</div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
