"use client";

import { motion } from "framer-motion";
import { Sparkles, Brain, Target, ShieldCheck, ArrowRight, Quote, Star } from "lucide-react";

export default function About() {
    const values = [
        {
            title: "Interactive Live Ecosystem",
            description: "We don't do pre-recorded sessions. Every class is live, interactive, and personalized for every student.",
            icon: Sparkles,
        },
        {
            title: "Science of Learning",
            description: "Our pedagogy is built on child psychology, ensuring skills are absorbed through curiosity, not pressure.",
            icon: Target,
        },
        {
            title: "Safety & Ethics",
            description: "Mentors are vetted and trained in digital ethics, providing a safe, positive space for your child to grow.",
            icon: ShieldCheck,
        }
    ];

    return (
        <section id="about" className="py-10 md:py-32 relative bg-white overflow-hidden">
            <div className="container px-4 md:px-6">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">

                    {/* Left: The Vision - Story focused */}
                    <div className="lg:col-span-6 space-y-12">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-[11px]">
                                <div className="w-12 h-[2px] bg-primary/20" />
                                The SparkEdX Mission
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                                More Than a <br /> Summer Camp. <br />
                                <span className="text-primary italic">A Foundation for Life.</span>
                            </h2>
                            <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-xl">
                                At SparkEdX, we believe that 'average' doesn't exist. Every child has a latent genius—they just need the right tools and the right environment to unlock it.
                            </p>
                        </div>

                        <div className="space-y-10">
                            {values.map((value, i) => (
                                <div key={i} className="flex gap-8 group">
                                    <div className="w-14 h-14 rounded-2xl bg-gray-50 flex-shrink-0 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors duration-500">
                                        <value.icon className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-xl font-bold text-gray-900 italic leading-tight">{value.title}</h4>
                                        <p className="text-gray-500 font-medium text-sm leading-relaxed">{value.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: The Trust Factor - Data & Quote focused */}
                    <div className="lg:col-span-6 space-y-10">
                        <div className="relative p-12 bg-gray-900 rounded-[40px] shadow-2xl overflow-hidden">
                            <div className="absolute top-0 right-0 p-8 opacity-10">
                                <Quote className="w-24 h-24 text-white" />
                            </div>

                            <div className="relative z-10 space-y-8">
                                <p className="text-2xl font-bold text-white italic leading-relaxed">
                                    "Our promise is simple: Visible results, zero pressure, and a lifetime of curiosity. We don't just teach modules; we mentor future thinkers."
                                </p>

                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 rounded-full border-2 border-white/20 bg-gray-800 p-1">
                                        <img src="https://image2url.com/r2/default/images/1771260605146-cea398e0-3d33-4dcd-9d63-16ac5f03e843.jpg" alt="Founder" className="w-full h-full object-cover rounded-full" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-white uppercase tracking-wider">GVG Krishna</p>
                                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Founder, SparkEdX Education</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 md:gap-6">
                            {[
                                { label: "Students", val: "5000+" },
                                { label: "Mentors", val: "150+" },
                                { label: "Expertise", val: "10+ Yrs" }
                            ].map((stat, i) => (
                                <div key={i} className="p-4 md:p-6 bg-gray-50 rounded-2xl md:rounded-3xl border border-gray-100 text-center flex flex-col justify-center">
                                    <p className="text-xl sm:text-2xl md:text-3xl font-black text-gray-950 tracking-tighter italic leading-none">{stat.val}</p>
                                    <p className="text-[8px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1.5 leading-none">{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="p-8 bg-primary/5 rounded-3xl border border-primary/10">
                            <div className="flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-sm font-bold text-gray-900">Parents' Choice 2024</p>
                                    <p className="text-xs font-medium text-gray-500">Highest rated summer program in India</p>
                                </div>
                                <div className="flex gap-1">
                                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-4 h-4 text-orange-400 fill-current" />)}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
