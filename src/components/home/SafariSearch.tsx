
"use client";


import { useEffect, useState } from "react";

import { useRouter } from "next/navigation";
import { CalendarDays, MapPin, Users, Search } from "lucide-react";
import toast from "react-hot-toast";

export default function SafariSearch() {
    const router = useRouter();

    const [destination, setDestination] = useState("");
    const [category, setCategory] = useState("");

    const [date, setDate] = useState("");
    const [today, setToday] = useState("");



    const [guests, setGuests] = useState("2");

    useEffect(() => {
        setToday(new Date().toISOString().split("T")[0]);
    }, []);

    const handleSearch = () => {
        if (!destination && !category && !date) {
            toast.error("Please select a destination, category or travel date.");
            return;
        }

        const params = new URLSearchParams();

        if (destination) params.set("destination", destination);
        if (category) params.set("category", category);
        if (date) params.set("date", date);

        params.set("guests", guests);

        router.push(`/packages?${params.toString()}`);
    };



    return (
        <section className="relative z-20 -mt-10 px-4">
            <div className="mx-auto max-w-6xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-2xl md:p-7">
                <div className="mb-5">
                    <p className="text-xs font-bold tracking-[0.25em] text-[#bb8c45]">
                        FIND YOUR EXPERIENCE
                    </p>
                    <h2 className="mt-2 font-heading text-2xl md:text-3xl">
                        Plan your next adventure
                    </h2>
                </div>

                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-[1.3fr_1.2fr_1.2fr_0.8fr_auto]">
                    <div>
                        <label className="mb-2 flex items-center gap-2 text-xs font-semibold">
                            <MapPin size={15} /> Destination
                        </label>
                        <select
                            value={destination}
                            onChange={(e) => setDestination(e.target.value)}
                            className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#bb8c45]"
                        >
                            <option value="">Any destination</option>
                            <option value="Maasai Mara">Maasai Mara</option>
                            <option value="Amboseli">Amboseli</option>
                            <option value="Serengeti">Serengeti</option>
                            <option value="Lake Nakuru">Lake Nakuru</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-xs font-semibold">
                            <Search size={15} /> Safari Type
                        </label>
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#bb8c45]"
                        >
                            <option value="">All experiences</option>
                            <option value="Wildlife Safari">Wildlife Safari</option>
                            <option value="Luxury Safari">Luxury Safari</option>
                            <option value="Adventure Safari">Adventure Safari</option>
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-xs font-semibold">
                            <CalendarDays size={15} /> Travel Date
                        </label>
                        <input
                            type="date"

                            min={today}

                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#bb8c45]"
                        />
                    </div>

                    <div>
                        <label className="mb-2 flex items-center gap-2 text-xs font-semibold">
                            <Users size={15} /> Travellers
                        </label>
                        <select
                            value={guests}
                            onChange={(e) => setGuests(e.target.value)}
                            className="h-12 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#bb8c45]"
                        >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                                <option key={n} value={n}>
                                    {n} {n === 1 ? "Person" : "People"}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-end">
                        <button
                            type="button"
                            onClick={handleSearch}
                            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[var(--primary)] px-6 font-semibold text-white transition-all hover:-translate-y-1 hover:shadow-lg lg:w-auto"
                        >
                            <Search size={17} />
                            Search
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
