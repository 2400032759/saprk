"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, MessageSquare, PhoneCall } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Home", href: "#hero" },
    { name: "Summer Skills", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Trainers", href: "#trainers" },
    { name: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (href: string) => {
        const element = document.querySelector(href);
        if (element) {
            const offset = 80;
            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
            const offsetPosition = elementPosition - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
            setIsOpen(false);
        }
    };

    return (
        <header className={cn(
            "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
            scrolled ? "py-3 px-4 md:px-8" : "py-6 px-4 md:px-8"
        )}>
            <motion.div
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={cn(
                    "container mx-auto max-w-7xl h-16 md:h-20 flex items-center justify-between px-6 rounded-2xl transition-all duration-300",
                    scrolled ? "bg-white/90 backdrop-blur-md shadow-lg border border-gray-100" : "bg-transparent border border-transparent"
                )}
            >
                {/* Logo Section */}
                <Link href="/" className="flex items-center gap-2 group" onClick={(e) => { e.preventDefault(); scrollToSection("#hero"); }}>
                    <div className="h-10 md:h-12 w-auto transition-transform group-hover:scale-105">
                        <img
                            src="https://image2url.com/r2/default/images/1771260781015-4ea7dbec-a59f-47d8-8534-0de3abebe14b.png"
                            alt="SparkEdX Logo"
                            className="h-full w-auto object-contain"
                        />
                    </div>
                </Link>

                {/* Desktop Nav - Focused & Clean */}
                <nav className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link) => (
                        <button
                            key={link.name}
                            onClick={() => scrollToSection(link.href)}
                            className="px-4 py-2 text-sm font-bold text-gray-500 hover:text-primary transition-all relative group"
                        >
                            {link.name}
                            <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-primary rounded-full scale-x-0 group-hover:scale-x-100 transition-transform origin-center" />
                        </button>
                    ))}
                </nav>

                {/* Desktop Actions */}
                <div className="hidden md:flex items-center gap-4">
                    {/* WhatsApp Quick Link */}
                    <Button
                        variant="ghost"
                        size="sm"
                        className="hidden xl:flex items-center gap-2 rounded-xl text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 font-bold"
                        onClick={() => window.open("https://wa.me/919052581710", "_blank")}
                    >
                        <MessageSquare className="w-4 h-4" />
                        Counselor
                    </Button>

                    <Button
                        className="bg-accent hover:bg-red-600 text-white font-bold rounded-xl px-8 h-12 shadow-md hover:shadow-lg transition-all"
                        onClick={() => scrollToSection("#pricing")}
                    >
                        Enroll Now
                    </Button>
                </div>

                {/* Mobile Interactions */}
                <div className="flex lg:hidden items-center gap-2">
                    <Button
                        size="sm"
                        className="bg-accent text-white font-bold rounded-xl px-5 h-10"
                        onClick={() => scrollToSection("#pricing")}
                    >
                        Enroll
                    </Button>
                    <Sheet open={isOpen} onOpenChange={setIsOpen}>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10">
                                <Menu className="w-6 h-6 text-gray-900" />
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right" className="w-[300px] border-none p-0">
                            <div className="h-full bg-white flex flex-col p-8 pt-20">
                                <nav className="flex flex-col gap-6">
                                    {navLinks.map((link) => (
                                        <button
                                            key={link.name}
                                            onClick={() => scrollToSection(link.href)}
                                            className="text-2xl font-bold text-gray-900 text-left hover:text-primary transition-colors"
                                        >
                                            {link.name}
                                        </button>
                                    ))}
                                </nav>

                                <div className="mt-auto space-y-3 pb-8">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest text-center mb-4">Questions? Chat with us</p>
                                    <Button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white h-14 rounded-2xl font-bold gap-2 text-lg">
                                        <MessageSquare className="w-5 h-5" /> WhatsApp
                                    </Button>
                                    <Button className="w-full bg-accent hover:bg-red-600 text-white h-14 rounded-2xl font-bold gap-2 text-lg" onClick={() => scrollToSection("#pricing")}>
                                        Enroll Now
                                    </Button>
                                </div>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </motion.div>
        </header>
    );
}
