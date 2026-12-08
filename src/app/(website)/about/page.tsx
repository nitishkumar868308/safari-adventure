
import type { Metadata } from "next";
import AboutClient from "@/components/about/AboutClient";

export const metadata: Metadata = {
    title: "About Us | Our Safari Story",
    description:
        "Discover our passion for African safaris, wildlife experiences and meaningful travel."
};

export default function AboutPage() {
    return <AboutClient />;
}
