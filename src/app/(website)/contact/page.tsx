
import type { Metadata } from "next";
import ContactClient from "@/components/contact/ContactClient";

export const metadata: Metadata = {
    title: "Contact Us | Plan Your African Safari",
    description:
        "Get in touch with our safari team and start planning your African wildlife adventure."
};

export default function ContactPage() {
    return <ContactClient />;
}
