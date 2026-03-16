"use client";

import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Dialog, DialogContent, DialogTrigger, DialogTitle } from "@/components/ui/dialog";

const videos = [
    {
        title: "Reading Confidently",
        student: "Aryan, 7 Years",
        embedUrl: "https://drive.google.com/file/d/1WyrnT2sCPvlg9IEMsYnHWVGEjmmCwXaF/preview"
    },
    {
        title: "Mental Math Mastery",
        student: "Sia, 9 Years",
        embedUrl: "https://drive.google.com/file/d/1TJkDYsZ7sLY-Znj18JyMs0VjXs-cJ4nt/preview"
    },
    {
        title: "Elegant Penmanship",
        student: "Kabir, 8 Years",
        embedUrl: "https://drive.google.com/file/d/18MfbDT-rYBrBUJzgTNoDf6X9Jfr5YWI7/preview"
    }
];

export default function StudentVideos() {
    return (
        <section id="videos" className="py-10 md:py-32 bg-gray-950 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-primary rounded-full blur-[150px]" />
                <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-accent rounded-full blur-[150px]" />
            </div>

            <div className="container px-4 md:px-8 relative z-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight text-white italic uppercase">
                        Our <span className="text-primary tracking-normal">Results</span>
                    </h2>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
                    {videos.map((video, index) => (
                        <Dialog key={index}>
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative"
                            >
                                <DialogTrigger asChild>
                                    <div className="glass rounded-[2rem] p-3 overflow-hidden border-none ring-1 ring-white/10 group-hover:shadow-[0_40px_80px_-20px_rgba(234,35,34,0.3)] transition-all duration-700 cursor-pointer">
                                        <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-900">
                                            {/* Real Video Preview Iframe */}
                                            <iframe
                                                src={`${video.embedUrl}?autoplay=0&controls=0&mute=1`}
                                                className="absolute inset-0 w-full h-full border-none pointer-events-none"
                                                title={video.title}
                                            />

                                            {/* Hover Overlay */}
                                            <div className="absolute inset-0 bg-gray-950/40 group-hover:bg-gray-950/20 transition-colors" />

                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-primary transition-all duration-500 shadow-2xl backdrop-blur-md border border-white/20">
                                                    <Play className="w-6 h-6 fill-current ml-1" />
                                                </div>
                                            </div>

                                            <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-gray-950/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                                                <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                                                <span className="text-[8px] font-black text-white uppercase tracking-widest">Real Result</span>
                                            </div>
                                        </div>
                                    </div>
                                </DialogTrigger>
                            </motion.div>

                            <DialogContent className="max-w-4xl p-0 bg-black border-none overflow-hidden aspect-video">
                                <DialogTitle className="sr-only">{video.title}</DialogTitle>
                                <iframe
                                    src={`${video.embedUrl}?autoplay=1`}
                                    className="w-full h-full border-none shadow-2xl"
                                    allow="autoplay"
                                    allowFullScreen
                                ></iframe>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
            </div>
        </section>
    );
}
