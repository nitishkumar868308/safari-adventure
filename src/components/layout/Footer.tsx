
import Link from "next/link";
import {
    ArrowUpRight,
    // Facebook,
    // Instagram,
    // Youtube,
    MapPin,
    Mail,
    Phone,
} from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#14251d] text-white">
            <div className="container-width grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    <Link href="/" className="font-heading text-3xl">
                        SAFARI
                    </Link>
                    <p className="mt-1 text-[10px] tracking-[0.35em] text-[#d9ad64]">
                        ADVENTURES
                    </p>
                    <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
                        Discover the extraordinary beauty of Africa through
                        meaningful adventures and unforgettable journeys.
                    </p>

                    {/* <div className="mt-6 flex gap-3">
                        {[Facebook, Instagram, Youtube].map((Icon, i) => (
                            <a
                                key={i}
                                href="#"
                                aria-label={["Facebook", "Instagram", "YouTube"][i]}
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-[#d9ad64] hover:text-[#14251d]"
                            >
                                <Icon size={17} />
                            </a>
                        ))}
                    </div> */}
                </div>

                <div>
                    <h3 className="font-semibold">Explore</h3>
                    <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
                        {[
                            ["Home", "/"],
                            ["Safari Packages", "/packages"],
                            ["Destinations", "/destinations"],
                            ["About Us", "/about"],
                            ["Gallery", "/gallery"],
                        ].map(([name, href]) => (
                            <Link key={name} href={href} className="hover:text-[#d9ad64]">
                                {name}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold">Useful Links</h3>
                    <div className="mt-6 flex flex-col gap-4 text-sm text-white/60">
                        <Link href="/booking" className="hover:text-[#d9ad64]">Book Your Safari</Link>
                        <Link href="/contact" className="hover:text-[#d9ad64]">Contact Us</Link>
                        <Link href="/faq" className="hover:text-[#d9ad64]">FAQs</Link>
                        <Link href="/privacy" className="hover:text-[#d9ad64]">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-[#d9ad64]">Terms & Conditions</Link>
                    </div>
                </div>

                <div>
                    <h3 className="font-semibold">Get In Touch</h3>
                    <div className="mt-6 space-y-5 text-sm text-white/60">
                        <p className="flex items-start gap-3">
                            <MapPin size={17} className="shrink-0 text-[#d9ad64]" />
                            Kenya, East Africa
                        </p>
                        <p className="flex items-center gap-3">
                            <Mail size={17} className="shrink-0 text-[#d9ad64]" />
                            hello@example.com
                        </p>
                        <p className="flex items-center gap-3">
                            <Phone size={17} className="shrink-0 text-[#d9ad64]" />
                            +254 700 000 000
                        </p>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/15">
                <div className="container-width flex flex-col justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
                    <p>© 2026 Safari Adventures. Demo website.</p>
                    <p className="flex items-center gap-1">
                        Made for the love of Africa <ArrowUpRight size={13} />
                    </p>
                </div>
            </div>
        </footer>
    );
}
