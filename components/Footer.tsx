"use client";

import { motion } from "framer-motion";
import { MessageCircle, Phone, Mail, Instagram, Facebook, Youtube } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full py-20 bg-gray-50 border-t border-gray-100">
            <div className="container px-4 md:px-6">
                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="space-y-6 lg:col-span-2">
                        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                            <div className="h-12 w-auto transition-transform group-hover:scale-105">
                                <img
                                    src="https://image2url.com/r2/default/images/1771260781015-4ea7dbec-a59f-47d8-8534-0de3abebe14b.png"
                                    alt="SparkEdX Logo"
                                    className="h-full w-auto object-contain"
                                />
                            </div>
                        </div>
                        <p className="text-gray-500 font-medium max-w-xs leading-relaxed text-sm">
                            World-class skill development for the next generation. We specialize in Phonics, Vedic Maths, and Handwriting to help children build a strong academic foundation.
                        </p>
                        <div className="flex gap-4">
                            {[Instagram, Facebook, Youtube].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 bg-white border border-gray-100 rounded-xl flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary transition-all shadow-sm">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Programs</h4>
                        <ul className="space-y-3 text-sm font-bold text-gray-600">
                            <li><a href="#hero" className="hover:text-primary transition-colors">Summer Skills Camp</a></li>
                            <li><a href="#courses" className="hover:text-primary transition-colors">Phonics Masterclass</a></li>
                            <li><a href="#courses" className="hover:text-primary transition-colors">Vedic Math Speed</a></li>
                            <li><a href="#courses" className="hover:text-primary transition-colors">Handwriting Pro</a></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Support</h4>
                        <ul className="space-y-3 text-sm font-bold text-gray-600">
                            <li><a href="#about" className="hover:text-primary transition-colors">About the Camp</a></li>
                            <li><a href="#contact" className="hover:text-primary transition-colors">Contact Support</a></li>
                            <li><a href="#pricing" className="hover:text-primary transition-colors">Refund Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Use</a></li>
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <h4 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Reach Us</h4>
                        <div className="space-y-4">
                            <a href="tel:+919052581710" className="flex items-center gap-3 text-sm font-bold text-gray-600 hover:text-primary transition-colors">
                                <Phone className="w-4 h-4 text-primary" />
                                <span>+91 90525 81710</span>
                            </a>
                            <a href="https://wa.me/919052581710" className="flex items-center gap-3 text-sm font-bold text-gray-600 hover:text-green-600 transition-colors">
                                <MessageCircle className="w-4 h-4 text-green-600 leading-none" />
                                <span>WhatsApp Support</span>
                            </a>
                            <a href="mailto:contact@sparkedx.com" className="flex items-center gap-3 text-sm font-bold text-gray-600 hover:text-accent transition-colors">
                                <Mail className="w-4 h-4 text-accent" />
                                <span>contact@sparkedx.com</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="mt-20 pt-8 border-t border-gray-100 flex flex-col md:row items-center justify-between gap-6">
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                        © {new Date().getFullYear()} SparkEdX Education India. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest text-gray-400">
                        <a href="#" className="hover:text-gray-900 transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-900 transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-gray-900 transition-colors">Cookie Policy</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
