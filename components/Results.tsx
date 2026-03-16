"use client";

import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Sparkles } from "lucide-react";

const results = [
    {
        title: "Reading Confidence",
        before: "Struggling with sound blending",
        after: "Confidently reading full sentences",
        icon: Sparkles,
        color: "bg-blue-600"
    },
    {
        title: "Faster Calculations",
        before: "Using fingers for basic additions",
        after: "Mental calculation in seconds",
        icon: TrendingUp,
        color: "bg-red-600"
    },
    {
        title: "Neat Handwriting",
        before: "Irregular spacing & illegible letters",
        after: "Elegant, clear & structured writing",
        icon: CheckCircle2,
        color: "bg-green-600"
    }
];

export default function Results() {
    return (
        <section id="results" className="py-8 md:py-24 bg-gray-50/50">
            <div className="container px-4 md:px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-black tracking-tight sm:text-5xl text-gray-900 mb-4">
                        Real Results <span className="text-primary italic">Parents Can See</span>
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium">
                        We don't just teach; we transform. Witness the measurable growth in your child's skills within 30 days.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3">
                    {results.map((item, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ y: -10 }}
                            className="bg-white rounded-[32px] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center group"
                        >
                            <div className={`${item.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg rotate-3 group-hover:rotate-0 transition-transform`}>
                                <item.icon className="w-8 h-8 text-white" />
                            </div>

                            <h3 className="text-2xl font-black text-gray-900 mb-6">{item.title}</h3>

                            <div className="w-full space-y-4 relative">
                                {/* Connector Line */}
                                <div className="absolute left-1/2 top-10 bottom-10 w-px bg-dashed bg-gray-200 -z-0" />

                                <div className="relative z-10 bg-gray-50 rounded-2xl p-4 border border-gray-100 italic transition-colors group-hover:bg-red-50/30">
                                    <span className="block text-[10px] uppercase font-black text-gray-400 mb-1 tracking-widest">Before</span>
                                    <p className="text-gray-500 font-medium">"{item.before}"</p>
                                </div>

                                <div className="flex justify-center py-2">
                                    <div className="bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                                        <TrendingUp className="w-4 h-4 text-primary" />
                                    </div>
                                </div>

                                <div className="relative z-10 bg-blue-50/50 rounded-2xl p-4 border border-blue-100 not-italic group-hover:bg-blue-50">
                                    <span className="block text-[10px] uppercase font-black text-primary mb-1 tracking-widest">After 30 Days</span>
                                    <p className="text-gray-900 font-bold">"{item.after}"</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
