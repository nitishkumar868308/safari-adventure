
import type { Metadata } from "next";
import BookingsClient from "@/components/admin/BookingsClient";

export const metadata: Metadata = {
    title: "Safari Bookings",
    description: "View and manage safari booking requests.",
};

export default function BookingsPage() {
    return <BookingsClient />;
}
