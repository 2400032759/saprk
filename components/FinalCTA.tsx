"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Zap } from "lucide-react";

export default function FinalCTA() {
    const scrollToPricing = () => {
        const element = document.getElementById("pricing");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <section className="py-10 md:py-32 bg-gray-950 text-white relative overflow-hidden">
            {/* Structural background - grounded */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
                <div className="absolute w-[800px] h-[800px] bg-primary/30 rounded-full blur-[120px] -top-1/2 -left-1/4" />
                <div className="absolute w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px] -bottom-1/4 -right-1/4" />
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="flex flex-col items-center text-center max-w-4xl mx-auto space-y-12">

                    <div className="space-y-6">
                        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <Zap className="h-4 w-4 text-accent fill-current" />
                            <span className="font-bold text-[10px] uppercase tracking-widest italic">Secure Your Reservation</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-none italic uppercase tracking-tighter">
                            The Journey To <br /> <span className="text-primary tracking-normal">Skill Mastery</span> <br /> Begins Today.
                        </h2>

                        <p className="text-xl md:text-2xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                            Don't let this summer be just another break. Give your child the tools to read faster, calculate mental maths, and write with elegance.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                        <Button
                            onClick={scrollToPricing}
                            className="h-20 px-12 rounded-2xl bg-accent hover:bg-red-600 text-white text-2xl font-black shadow-2xl transition-all group"
                        >
                            Enroll My Child Today
                            <ArrowRight className="ml-4 h-6 w-6 group-hover:translate-x-2 transition-transform duration-300" />
                        </Button>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-10 pt-12 border-t border-white/5 w-full">
                        {[
                            "May Batch: 08 Seats Left",
                            "Money-Back Commitment",
                            "Expert Live Interaction"
                        ].map((text, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs font-bold text-gray-500 uppercase tracking-widest italic">
                                <div className="w-1.5 h-1.5 rounded-full bg-primary/40" />
                                {text}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
