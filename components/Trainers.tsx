"use client";

import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ShieldCheck, Award, Star, Users, GraduationCap, CheckCircle2 } from "lucide-react";

const trainers = [
    {
        name: "G V G Krishna",
        role: "Senior Mathematics & Competitive Exam Trainer",
        credibility: "10 years as High School & Intermediate Math Faculty with 92% aggregate success.",
        experience: "15+ Years specialized in Competitive Exam Training (SSC, RRB, Banking).",
        kids: "Trained 10,000+ Students",
        achievements: "1,000+ Government Job Selections",
        image: "https://image2url.com/r2/default/images/1771260605146-cea398e0-3d33-4dcd-9d63-16ac5f03e843.jpg"
    },
    {
        name: "Sk Shahanaaz",
        role: "UK-Certified Phonics, Handwriting & Grammar Coach",
        credibility: "Senior Educator with 15 years expertise in schools & competitive exam training.",
        experience: "Trained 500+ teachers; UK-Certified foundational language specialist.",
        kids: "Trained 3,000+ Students",
        achievements: "Reach of 2,000+ Children",
        image: "https://image2url.com/r2/default/images/1771260629229-c12c5757-5204-443b-8fcf-16ecedf2060f.jpg"
    }
];

export default function Trainers() {
    return (
        <section id="trainers" className="py-8 md:py-24 bg-white relative">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-black tracking-tight sm:text-5xl text-gray-900 mb-6 uppercase tracking-tighter italic">
                        Meet Our <span className="text-primary italic">Expert Mentors</span>
                    </h2>
                    <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
                        A power-blend of school academic expertise and competitive exam mastery to nurture confidence and analytical thinking.
                    </p>
                </div>

                <div className="grid gap-12 sm:grid-cols-2 max-w-5xl mx-auto">
                    {trainers.map((trainer, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -15 }}
                            className="group relative"
                        >
                            <div className="absolute -inset-2 bg-gradient-to-tr from-blue-100 to-red-100 rounded-[48px] opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 -z-10"></div>
                            <Card className="border-none shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.1)] rounded-[40px] overflow-hidden bg-white transition-all duration-500">
                                <div className="relative aspect-[4/5] overflow-hidden">
                                    <img
                                        src={trainer.image}
                                        alt={trainer.name}
                                        className="object-cover w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/20 to-transparent opacity-80" />

                                    <div className="absolute bottom-6 left-6 right-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                        <h3 className="text-3xl font-black mb-1">{trainer.name}</h3>
                                        <div className="flex items-center gap-2">
                                            <Award className="w-4 h-4 text-yellow-400" />
                                            <span className="text-xs font-black uppercase tracking-widest text-gray-300">{trainer.role}</span>
                                        </div>
                                    </div>
                                </div>

                                <CardContent className="p-8 space-y-6">
                                    <div className="space-y-4">
                                        <div className="flex gap-3">
                                            <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-1" />
                                            <p className="text-sm font-bold text-gray-600 leading-relaxed italic">"{trainer.credibility}"</p>
                                        </div>
                                        <div className="flex gap-3">
                                            <GraduationCap className="w-5 h-5 text-accent shrink-0 mt-1" />
                                            <p className="text-sm font-medium text-gray-500 leading-relaxed">{trainer.experience}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-3 pt-6 border-t border-gray-100">
                                        <div className="flex items-center gap-3">
                                            <Users className="w-4 h-4 text-primary" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">{trainer.kids}</span>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">{trainer.achievements}</span>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-20 p-10 bg-gray-950 rounded-[40px] text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-primary/20 to-transparent" />
                    <h4 className="text-2xl font-black text-white mb-2 relative z-10 italic tracking-tight uppercase">Legacy of Excellence</h4>
                    <p className="text-gray-400 font-medium relative z-10">Every mentor at SparkEdX brings a unique blend of academic rigour and competitive-level problem solving to ensure your child stays ahead.</p>
                </div>
            </div>
        </section>
    );
}
