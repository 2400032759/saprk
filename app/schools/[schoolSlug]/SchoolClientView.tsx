"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Star, BookOpen, Calculator, PenTool, Gift, GraduationCap, ShieldCheck, Phone, Mail, MessageCircle, MapPin, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Courses from "@/components/Courses";
import Trainers from "@/components/Trainers";
import StudentVideos from "@/components/StudentVideos";
import Testimonials from "@/components/Testimonials";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SchoolData {
  name: string;
  logoUrl?: string;
  description?: string;
  offlinePaymentLink?: string;
  onlinePaymentLink?: string;
}

export default function SchoolClientView({ school }: { school: SchoolData }) {
    const scrollToPricing = () => {
        const element = document.getElementById("pricing");
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section - Branded for School */}
            <section id="hero" className="relative pt-32 md:pt-48 pb-16 overflow-hidden bg-white">
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 right-0 w-full lg:w-2/3 h-2/3 bg-blue-50/40 blur-[100px] rounded-full -translate-y-1/3 translate-x-1/4" />
                </div>

                <div className="container px-4 md:px-6 relative z-10">
                    <div className="max-w-4xl mx-auto text-center space-y-8">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/5 border border-primary/10 shadow-sm"
                        >
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            <span className="text-[11px] font-black text-primary uppercase tracking-widest">Official School Partnership</span>
                        </motion.div>

                        {school.logoUrl && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="flex justify-center"
                            >
                                <img
                                    src={school.logoUrl}
                                    alt={`${school.name} Logo`}
                                    className="h-24 md:h-32 w-auto object-contain"
                                />
                            </motion.div>
                        )}

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-5xl md:text-8xl font-black text-gray-950 leading-[0.9] tracking-tighter"
                        >
                            {school.name} <br />
                            <span className="text-primary italic">Summer Skills Camp</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl md:text-2xl text-gray-500 font-medium max-w-2xl mx-auto"
                        >
                            {school.description || `Strengthening Student Skills Beyond the Classroom. A special value-added initiative for ${school.name} students.`}
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="pt-8"
                        >
                            <Button
                                size="lg"
                                onClick={scrollToPricing}
                                className="h-16 md:h-20 px-12 rounded-2xl bg-accent hover:bg-red-600 text-white font-black text-xl shadow-2xl transition-all group"
                            >
                                Secure Special School Price
                                <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* About the Program */}
            <Reveal width="100%">
                <section id="about" className="py-20 bg-gray-50/50">
                    <div className="container px-4 md:px-6">
                        <div className="grid lg:grid-cols-2 gap-16 items-center max-w-6xl mx-auto">
                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight">
                                        A Value-Added <br /> <span className="text-primary italic">Summer Initiative.</span>
                                    </h2>
                                    <p className="text-xl text-gray-500 font-medium leading-relaxed">
                                        At {school.name}, we believe in nurturing every child’s learning potential beyond regular academics. This structured skill-development program is designed to help students return to school with improved confidence.
                                    </p>
                                </div>

                                <div className="grid gap-6">
                                    {[
                                        { title: "Reading & Pronunciation", desc: "Mastering phonics for better English fluency.", icon: BookOpen },
                                        { title: "Speed & Accuracy", desc: "Vedic Maths for faster mental calculations.", icon: Calculator },
                                        { title: "Neat Penmanship", desc: "Fine-tuning handwriting for clarity and speed.", icon: PenTool }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-5 items-start">
                                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-primary shrink-0">
                                                <item.icon className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-gray-900 text-lg">{item.title}</h4>
                                                <p className="text-gray-500 font-medium">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-square rounded-[3rem] bg-gradient-to-tr from-primary/10 to-transparent p-4">
                                    <img
                                        src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1000&auto=format&fit=crop"
                                        alt="School Initiative"
                                        className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </Reveal>

            {/* Courses Offered */}
            <Reveal width="100%">
                <Courses />
            </Reveal>

            {/* Bonus Section */}
            <Reveal width="100%">
                <section className="py-24 bg-white relative overflow-hidden">
                    <div className="container px-4 md:px-6">
                        <div className="max-w-4xl mx-auto text-center space-y-4 mb-16">
                            <h2 className="text-4xl md:text-6xl font-black text-gray-950 uppercase italic leading-none">
                                Bonus Learning – <span className="text-primary tracking-normal">Included Free</span>
                            </h2>
                            <p className="text-xl text-gray-500 font-medium max-w-2xl mx-auto">
                                {school.name} is providing additional resources worth <span className="text-gray-950 font-bold">₹20,000</span> to support continuous practice.
                            </p>
                        </div>

                        <div className="grid gap-6 md:grid-cols-3 max-w-5xl mx-auto">
                            {[
                                { name: "Phonics Course", value: "₹4,000", bg: "bg-blue-50" },
                                { name: "Spelling Rules", value: "₹3,000", bg: "bg-red-50" },
                                { name: "Handwriting Rules", value: "₹3,000", bg: "bg-emerald-50" }
                            ].map((bonus, i) => (
                                <Card key={i} className="border-none shadow-sm rounded-3xl overflow-hidden group">
                                    <CardContent className={`p-8 ${bonus.bg} transition-all duration-500 group-hover:scale-[1.02]`}>
                                        <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-primary mb-6 shadow-sm">
                                            <Gift className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-xl font-black text-gray-900 mb-2 italic uppercase">{bonus.name}</h3>
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-bold text-gray-400 line-through">{bonus.value}</span>
                                            <span className="text-emerald-600 font-black text-xs uppercase tracking-widest">Included Free</span>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>

                        <div className="mt-8 grid gap-6 md:grid-cols-2 max-w-5xl mx-auto">
                            {[
                                { name: "Aptitude & Reasoning Guide", value: "₹2,000" },
                                { name: "Extra Phonics Practice", value: "₹3,000" }
                            ].map((item, i) => (
                                <div key={i} className="p-6 rounded-2xl border border-gray-100 flex items-center justify-between group hover:border-primary/20 transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                                            <CheckCircle2 className="w-5 h-5" />
                                        </div>
                                        <span className="font-bold text-gray-900 uppercase italic text-sm">{item.name}</span>
                                    </div>
                                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">Added Bonus</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </Reveal>

            {/* Pricing Section - School Special */}
            <Reveal width="100%">
                <section id="pricing" className="py-24 bg-gray-50 overflow-hidden relative">
                    <div className="container px-4 md:px-6">
                        <div className="text-center space-y-4 mb-20">
                            <h2 className="text-4xl md:text-6xl font-black text-gray-950 uppercase italic leading-none">
                                Special <span className="text-primary tracking-normal">School Offer</span>
                            </h2>
                            <p className="text-xl text-gray-500 font-medium max-w-xl mx-auto italic">
                                Exclusive subsidized rates for {school.name} students.
                            </p>
                        </div>

                        <div className={`grid ${school.offlinePaymentLink && school.onlinePaymentLink ? 'md:grid-cols-2' : 'max-w-xl mx-auto'} gap-8 ${!school.offlinePaymentLink && !school.onlinePaymentLink ? 'max-w-5xl mx-auto' : ''}`}>
                            {/* Offline Offer */}
                            {school.offlinePaymentLink && (
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="relative bg-white rounded-[40px] p-12 shadow-[0_40px_100px_-20px_rgba(234,35,34,0.15)] border-2 border-primary/20 overflow-hidden"
                            >
                                <div className="absolute top-6 right-8 bg-red-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg animate-pulse">Most Popular</div>
                                <div className="space-y-8">
                                    <div className="space-y-4">
                                        <h3 className="text-4xl font-black text-gray-900 italic uppercase">Offline Program</h3>
                                        <div className="flex flex-col">
                                            <span className="text-lg font-bold text-gray-300 line-through">Value: ₹25,000</span>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-6xl font-black text-primary tracking-tighter">₹2,499</span>
                                                <span className="text-lg font-bold text-primary uppercase tracking-widest italic">Only</span>
                                            </div>
                                        </div>
                                    </div>

                                    <ul className="space-y-4">
                                        {["Physical Interaction", "Printed Materials", "At School/Center"].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-gray-600 font-bold">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {item}
                                            </li>
                                        ))}
                                    </ul>

                                    <Button asChild className="w-full h-20 bg-primary hover:bg-red-600 text-white rounded-2xl text-xl font-bold shadow-xl transition-all group">
                                        <a href={school.offlinePaymentLink} target="_blank" rel="noopener noreferrer">
                                            Pre-Enroll for Offline <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
                                        </a>
                                    </Button>
                                </div>
                            </motion.div>
                            )}

                            {/* Online Offer */}
                            {school.onlinePaymentLink && (
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="relative bg-white rounded-[40px] p-12 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-gray-100 overflow-hidden group"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -translate-y-4 translate-x-4" />
                                <div className="space-y-8 relative z-10">
                                    <div className="space-y-4">
                                        <h3 className="text-4xl font-black text-gray-900 italic uppercase">Online Program</h3>
                                        <div className="flex flex-col">
                                            <span className="text-lg font-bold text-gray-300 line-through">Value: ₹20,000</span>
                                            <div className="flex items-baseline gap-2">
                                                <span className="text-6xl font-black text-gray-950 tracking-tighter">₹1,299</span>
                                                <span className="text-lg font-bold text-primary uppercase tracking-widest italic">Only</span>
                                            </div>
                                        </div>
                                    </div>

                                    <ul className="space-y-4">
                                        {["Live Mentorship", "Full Bonus Access", "Recorded Library"].map((item, i) => (
                                            <li key={i} className="flex items-center gap-3 text-gray-600 font-bold">
                                                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {item}
                                            </li>
                                        ))}
                                    </ul>

                                    <Button asChild className="w-full h-20 bg-gray-950 hover:bg-black text-white rounded-2xl text-xl font-bold shadow-xl transition-all group">
                                        <a href={school.onlinePaymentLink} target="_blank" rel="noopener noreferrer">
                                            Register Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1" />
                                        </a>
                                    </Button>
                                </div>
                            </motion.div>
                            )}
                        </div>
                    </div>
                </section>
            </Reveal>

            {/* Trainers Section */}
            <Reveal width="100%">
                <Trainers />
            </Reveal>

            {/* Program Details Summary */}
            <Reveal width="100%">
                <section className="py-20 bg-white">
                    <div className="container px-4 md:px-6">
                        <div className="max-w-5xl mx-auto p-12 md:p-16 rounded-[40px] border border-gray-100 shadow-sm grid md:grid-cols-3 gap-10">
                            {[
                                { label: "Duration", val: "May 1st – May 31st", icon: Clock },
                                { label: "Delivery Mode", val: "As facilitated by school", icon: GraduationCap },
                                { label: "Target Students", val: `${school.name} Students`, icon: ShieldCheck }
                            ].map((item, i) => (
                                <div key={i} className="space-y-4 text-center md:text-left">
                                    <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary mx-auto md:mx-0">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{item.label}</p>
                                        <p className="text-lg font-bold text-gray-900 italic tracking-tight">{item.val}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </Reveal>

            {/* Parent Message */}
            <Reveal width="100%">
                <section className="py-24 bg-primary relative overflow-hidden">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.1),transparent)]" />
                    <div className="container px-4 md:px-6 relative z-10 text-center space-y-10">
                        <h2 className="text-4xl md:text-7xl font-black text-white italic uppercase tracking-tighter leading-none">
                            Message <br className="md:hidden" /> to <span className="text-gray-950">Parents</span>
                        </h2>
                        <p className="text-xl md:text-2xl text-white/90 font-medium max-w-3xl mx-auto leading-relaxed">
                            "At {school.name}, we are committed to providing meaningful learning opportunities that support our students’ growth. The Summer Skills Camp is designed to help children build strong foundations and prepare confidently for future academic success."
                        </p>
                        <div className="pt-6">
                            <div className="inline-block px-8 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-md">
                                <span className="text-white font-bold uppercase tracking-[0.3em] text-xs">A {school.name} Initiative</span>
                            </div>
                        </div>
                    </div>
                </section>
            </Reveal>

            <Reveal width="100%">
                <StudentVideos />
            </Reveal>

            <Reveal width="100%">
                <Testimonials />
            </Reveal>

            <Footer />
        </main>
    );
}
