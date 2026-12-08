
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ExperienceBanner() {
    return (
        <section className="relative overflow-hidden bg-[#183d32] text-white">
            <div className="absolute inset-0 opacity-30">
                <img
                    src="https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=max&w=1800&q=85"
                    alt="African wilderness"
                    className="h-full w-full object-contain"
                />
            </div>

            <div className="container-width relative py-24 text-center md:py-32">
                <p className="mb-6 text-xs font-bold tracking-[0.3em] text-[#e7bd73]">
                    YOUR NEXT GREAT ADVENTURE
                </p>

                <h2 className="mx-auto max-w-3xl font-heading text-4xl leading-tight sm:text-5xl md:text-6xl">
                    The wild is calling.
                    <span className="block italic text-[#e7bd73]">
                        Will you answer?
                    </span>
                </h2>

                <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/70">
                    Let us help you create a safari experience that stays with you
                    long after the journey ends.
                </p>

                <Link
                    href="/booking"
                    className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d9ad64] px-8 py-4 text-sm font-bold text-[#183d32] transition-all hover:-translate-y-1 hover:bg-[#edc982]"
                >
                    Start Planning Your Safari
                    <ArrowUpRight size={18} />
                </Link>
            </div>
        </section>
    );
}
