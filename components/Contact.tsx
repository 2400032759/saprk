"use client";

import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { toast } from "sonner";
import { Phone, Mail, MessageCircle, ArrowRight, ShieldCheck, Clock } from "lucide-react";
import { motion } from "framer-motion";

type FormData = {
    parentName: string;
    phone: string;
    childAge: string;
    program: "online" | "offline";
};

export default function Contact() {
    const { register, handleSubmit, formState: { errors } } = useForm<FormData>();
    const onSubmit = (data: FormData) => {
        console.log(data);
        toast.success("Consultation Request Received! Our mentorship team will call you back shortly.");
    };

    return (
        <section id="contact" className="py-10 md:py-32 relative bg-white">
            <div className="container px-4 md:px-6">
                <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">

                    <div className="lg:col-span-12 xl:col-span-5 space-y-12">
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-[0.2em] text-[11px]">
                                <div className="w-12 h-[2px] bg-primary/20" />
                                Enrollment Concierge
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black text-gray-900 leading-tight">
                                Design Your <br /> Child's <span className="text-primary italic">Success Path.</span>
                            </h2>
                            <p className="text-xl text-gray-400 font-medium leading-relaxed max-w-xl">
                                Have questions about the curriculum or delivery mode? Our expert counselors are available for a 1:1 strategy call to help you decide.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-3 xl:grid-cols-1 gap-8">
                            {[
                                {
                                    icon: Phone,
                                    label: "Counseling Hotline",
                                    value: "+91 90525 81710",
                                    href: "tel:+919052581710",
                                    color: "text-blue-600",
                                    bg: "bg-blue-50"
                                },
                                {
                                    icon: MessageCircle,
                                    label: "Direct WhatsApp",
                                    value: "Chat Now",
                                    href: "https://wa.me/919052581710",
                                    color: "text-emerald-600",
                                    bg: "bg-emerald-50"
                                },
                                {
                                    icon: Mail,
                                    label: "Admissions Email",
                                    value: "contact@sparkedx.com",
                                    href: "mailto:contact@sparkedx.com",
                                    color: "text-red-600",
                                    bg: "bg-red-50"
                                }
                            ].map((item, i) => (
                                <a
                                    key={i}
                                    href={item.href}
                                    className="flex flex-col xl:flex-row items-center xl:items-start gap-6 group text-center xl:text-left"
                                >
                                    <div className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} shrink-0 transition-transform group-hover:scale-110`}>
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{item.label}</p>
                                        <p className="text-lg font-bold text-gray-900 italic hover:text-primary transition-colors cursor-pointer">{item.value}</p>
                                    </div>
                                </a>
                            ))}
                        </div>

                        <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 flex items-center gap-6">
                            <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary">
                                <Clock className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-bold text-gray-500 uppercase tracking-widest leading-loose">
                                Consultation hours: <br /> <span className="text-gray-900">Mon - Sat | 9:00 AM - 7:00 PM</span>
                            </p>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="lg:col-span-12 xl:col-span-7"
                    >
                        <div className="bg-white rounded-[40px] p-8 md:p-16 border border-gray-100 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.06)] ring-1 ring-gray-950/5">
                            <div className="mb-12">
                                <h3 className="text-3xl font-bold text-gray-900 tracking-tight uppercase italic mb-2">Request Callback</h3>
                                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest italic">A senior counselor will reach out within 2 working hours</p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <Label htmlFor="parentName" className="font-bold uppercase tracking-widest text-[11px] text-gray-500 ml-1">Parent Name</Label>
                                        <Input
                                            id="parentName"
                                            placeholder="Full Name"
                                            className="h-14 px-6 rounded-xl border-gray-100 bg-gray-50/50 font-bold focus:bg-white transition-all text-base"
                                            {...register("parentName", { required: true })}
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <Label htmlFor="phone" className="font-bold uppercase tracking-widest text-[11px] text-gray-500 ml-1">Mobile Number</Label>
                                        <Input
                                            id="phone"
                                            placeholder="+91"
                                            type="tel"
                                            className="h-14 px-6 rounded-xl border-gray-100 bg-gray-50/50 font-bold focus:bg-white transition-all text-base"
                                            {...register("phone", { required: true })}
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <Label htmlFor="childAge" className="font-bold uppercase tracking-widest text-[11px] text-gray-500 ml-1">Child's Current Age</Label>
                                        <Input
                                            id="childAge"
                                            placeholder="Age"
                                            type="number"
                                            className="h-14 px-6 rounded-xl border-gray-100 bg-gray-50/50 font-bold focus:bg-white transition-all text-base"
                                            {...register("childAge", { required: true })}
                                        />
                                    </div>

                                    <div className="space-y-3">
                                        <Label className="font-bold uppercase tracking-widest text-[11px] text-gray-500 ml-1">Preferred Mode</Label>
                                        <RadioGroup defaultValue="online" className="flex items-center gap-6 py-3">
                                            <div className="flex items-center space-x-2.5">
                                                <RadioGroupItem value="online" id="c-online" {...register("program")} />
                                                <Label htmlFor="c-online" className="font-bold text-sm cursor-pointer text-gray-700">Online Live</Label>
                                            </div>
                                            <div className="flex items-center space-x-2.5">
                                                <RadioGroupItem value="offline" id="c-offline" {...register("program")} />
                                                <Label htmlFor="c-offline" className="font-bold text-sm cursor-pointer text-gray-700">Center</Label>
                                            </div>
                                        </RadioGroup>
                                    </div>
                                </div>

                                <Button type="submit" className="w-full bg-gray-900 hover:bg-black text-white h-20 rounded-2xl text-xl font-bold shadow-xl transition-all gap-4 group">
                                    Confirm Invitation Request <ArrowRight className="w-5 h-5 group-hover:translate-x-1" />
                                </Button>

                                <div className="flex items-center justify-center gap-3 text-xs font-bold text-gray-400 uppercase tracking-widest mt-6">
                                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                                    Guaranteed privacy • Data not shared
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
