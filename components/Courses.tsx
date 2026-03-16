"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { BookOpen, Calculator, Pencil, CheckCircle2, Bookmark, ArrowRight } from "lucide-react";

const courses = [
    {
        title: "Phonics Mastery",
        category: "LITERACY",
        description: "Build a rock-solid foundation for reading and spelling. Our method goes beyond just sounds.",
        icon: BookOpen,
        color: "text-blue-600",
        bg: "bg-blue-50/50",
        outcomes: ["Fluency in 30 Days", "Correct Pronunciation", "Self-Correction Skills"],
        tagline: "Total Confidence"
    },
    {
        title: "Vedic Maths",
        category: "NUMERACY",
        description: "Ancient techniques for lightning-fast calculations. Eliminate the fear of numbers forever.",
        icon: Calculator,
        color: "text-accent",
        bg: "bg-red-50/50",
        outcomes: ["10x Calculation Speed", "Mental Sum Mastery", "Exam Strategy"],
        tagline: "Speed & Accuracy"
    },
    {
        title: "Smart Handwriting",
        category: "FINE MOTOR",
        description: "Science-backed techniques to improve legibility, speed, and overall elegance.",
        icon: Pencil,
        color: "text-emerald-600",
        bg: "bg-emerald-50/50",
        outcomes: ["Perfect Formation", "Comfortable Grip", "Improved Speed"],
        tagline: "Expression & Style"
    }
];

export default function Courses() {
    return (
        <section id="courses" className="py-10 md:py-32 bg-white relative">
            <div className="container px-4 md:px-6">

                {/* Section Header - Properly Aligned */}
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-20">
                    <div className="max-w-2xl space-y-6">
                        <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-[11px]">
                            <div className="w-8 h-[2px] bg-primary/20" />
                            The SparkEdX Curriculum
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                            Academic Excellence <br /> Through <span className="text-primary italic">Practical Mastery.</span>
                        </h2>
                    </div>
                    <p className="text-lg text-gray-500 font-medium max-w-sm leading-relaxed border-l-2 border-gray-100 pl-6">
                        We focus on the skills that schools often miss but life demands. Each course is designed for immediate, visible impact.
                    </p>
                </div>

                {/* Courses Grid - Uniform Alignment */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {courses.map((course, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group flex flex-col h-full bg-white rounded-3xl border border-gray-100 hover:border-gray-200 hover:shadow-2xl hover:shadow-gray-200/50 transition-all duration-500 overflow-hidden"
                        >
                            <div className="p-10 flex-1 space-y-8">
                                <div className="flex justify-between items-start">
                                    <div className={`w-14 h-14 rounded-2xl ${course.bg} flex items-center justify-center transition-transform group-hover:scale-110 duration-500`}>
                                        <course.icon className={`w-7 h-7 ${course.color}`} />
                                    </div>
                                    <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">{course.category}</span>
                                </div>

                                <div className="space-y-4">
                                    <h3 className="text-2xl font-bold text-gray-900 leading-tight italic">{course.title}</h3>
                                    <p className="text-sm text-gray-400 font-medium leading-relaxed group-hover:text-gray-500 transition-colors">
                                        {course.description}
                                    </p>
                                </div>

                                <div className="space-y-4 pt-6 border-t border-gray-50">
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-primary/40">Core Outcomes</p>
                                    <ul className="space-y-3">
                                        {course.outcomes.map((outcome, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm font-bold text-gray-600">
                                                <CheckCircle2 className="w-4 h-4 text-primary/20 group-hover:text-primary transition-colors" />
                                                {outcome}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="px-10 py-6 bg-gray-50/50 border-t border-gray-50 flex items-center justify-between group-hover:bg-primary transition-all duration-500">
                                <div className="flex items-center gap-2">
                                    <Bookmark className="w-4 h-4 text-gray-300 group-hover:text-white/50" />
                                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400 group-hover:text-white/70">Certificate Track</span>
                                </div>
                                <span className="text-xs font-bold text-gray-950 italic group-hover:text-white">{course.tagline}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Support Bar - Aligned & Professional */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-16 p-8 bg-gray-950 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0">
                            <ArrowRight className="w-6 h-6" />
                        </div>
                        <div className="text-center md:text-left">
                            <p className="text-lg font-bold text-white">Need help choosing a skill for your child?</p>
                            <p className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">Get a free consultation with our senior mentorship team</p>
                        </div>
                    </div>
                    <Button className="h-14 px-10 rounded-xl bg-white text-gray-950 hover:bg-gray-100 font-bold whitespace-nowrap">
                        Schedule My Call
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
