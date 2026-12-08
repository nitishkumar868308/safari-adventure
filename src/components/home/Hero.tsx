
"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
    ArrowDown,
    ArrowRight,
    Compass,
    MapPin,
    Sparkles,
} from "lucide-react";

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-[#14251d] text-white">
            <div className="absolute inset-0">
                <img
                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=max&w=2200&q=90"
                    alt="African wildlife safari landscape"
                    className="h-full w-full object-contain object-center opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#10251c]/95 via-[#10251c]/65 to-[#10251c]/15" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#10251c]/70 via-transparent to-[#10251c]/15" />
            </div>

            <div className="container-width relative flex min-h-[690px] flex-col justify-center py-24 md:min-h-[760px]">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-[780px]"
                >
                    <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 backdrop-blur-md">
                        <Sparkles size={14} className="text-[#e6bd6d]" />
                        <span className="text-[10px] font-semibold uppercase tracking-[0.24em]">
                            Discover the extraordinary Africa
                        </span>
                    </div>

                    <h1 className="font-heading text-5xl leading-[1.12] tracking-tight sm:text-6xl md:text-7xl lg:text-[88px]">
                        Where the wild
                        <br />
                        <span className="italic text-[#e7bd73]">
                            meets wonder.
                        </span>
                    </h1>

                    <p className="mt-7 max-w-[570px] text-base leading-8 text-white/75 md:text-lg">
                        Journey beyond the ordinary. Discover breathtaking landscapes,
                        incredible wildlife and unforgettable African safari experiences.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-4">
                        <Link
                            href="/packages"
                            className="group flex items-center gap-3 rounded-full bg-[#d9ad64] px-7 py-4 text-sm font-bold text-[#182a20] transition-all hover:-translate-y-1 hover:bg-[#edc982]"
                        >
                            Explore Safaris
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/about"
                            className="flex items-center gap-2 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold transition-all hover:bg-white/10"
                        >
                            Discover Our Story
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="mt-20 grid max-w-[650px] grid-cols-3 gap-5 border-t border-white/25 pt-7"
                >
                    {[
                        ["15+", "Years of Experience"],
                        ["40+", "Safari Experiences"],
                        ["12+", "Destinations"],
                    ].map(([number, label]) => (
                        <div key={label}>
                            <p className="font-heading text-3xl text-[#e7bd73] md:text-4xl">
                                {number}
                            </p>
                            <p className="mt-2 text-xs text-white/65 md:text-sm">
                                {label}
                            </p>
                        </div>
                    ))}
                </motion.div>

                <div className="absolute bottom-8 right-0 hidden items-center gap-3 text-xs tracking-widest text-white/60 md:flex">
                    SCROLL TO EXPLORE
                    <ArrowDown size={16} />
                </div>
            </div>
        </section>
    );
}
