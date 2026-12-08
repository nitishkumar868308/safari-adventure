
import type { Metadata } from "next";
import FAQClient from "@/components/faq/FAQClient";

export const metadata: Metadata = {
    title: "Frequently Asked Questions",
    description:
        "Find answers about safari packages, bookings, payments and travel information.",
};

export default function FAQPage() {
    return <FAQClient />;
}
