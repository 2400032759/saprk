"use client";

import { Star, Quote } from "lucide-react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
    {
        name: "Priya Sharma",
        role: "Parent of 7yo",
        text: "The Phonics classes were a game-changer for my daughter. She went from struggling with basic words to reading storybooks in just a month! Highly recommended.",
        rating: 5,
        avatar: "PS"
    },
    {
        name: "Rahul Mehra",
        role: "Parent of 9yo",
        text: "Vedic Maths made calculations fun for my son. He used to hate maths, but now he takes it as a challenge. The trainer was very patient and engaging.",
        rating: 5,
        avatar: "RM"
    },
    {
        name: "Anita Desai",
        role: "Parent of 6yo",
        text: "Amazing Handwriting course. I never thought my son's messy writing could improve so much in such a short time. The feedback session was very helpful.",
        rating: 5,
        avatar: "AD"
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
            {/* Decorative accent */}
            <div className="absolute top-0 right-0 p-20 opacity-[0.03] text-primary rotate-12 pointer-events-none">
                <Quote className="w-96 h-96" />
            </div>

            <div className="container px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-black tracking-tight sm:text-5xl text-gray-900 mb-4">
                        Trusted by <span className="text-primary italic">1000+ Happy Parents</span>
                    </h2>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg font-medium">
                        Don't just take our word for it. Here's what parents are saying about their child's experience at Spark EdX.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto">
                    {testimonials.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-gray-50/50 rounded-[40px] p-10 border border-gray-100 flex flex-col items-start shadow-sm hover:shadow-xl hover:bg-white transition-all duration-300 group"
                        >
                            <div className="flex gap-1 mb-6">
                                {[...Array(item.rating)].map((_, i) => (
                                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                                ))}
                            </div>

                            <blockquote className="text-gray-700 text-lg font-medium leading-relaxed mb-8 relative">
                                "{item.text}"
                            </blockquote>

                            <div className="flex items-center gap-4 mt-auto">
                                <Avatar className="w-14 h-14 border-2 border-white shadow-lg">
                                    <AvatarFallback className="bg-primary text-white font-black">{item.avatar}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <h4 className="font-black text-gray-900 leading-tight">{item.name}</h4>
                                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{item.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
