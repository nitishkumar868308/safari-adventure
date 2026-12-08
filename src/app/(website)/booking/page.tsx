
import type { Metadata } from "next";
import { Suspense } from "react";
import BookingClient from "@/components/booking/BookingClient";

export const metadata: Metadata = {
    title: "Book Your Safari",
    description:
        "Plan your African safari adventure. Choose your package, travel date and submit your booking request.",
};

export default function BookingPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[70vh] items-center justify-center">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--primary)]" />
                </div>
            }
        >
            <BookingClient />
        </Suspense>
    );
}
