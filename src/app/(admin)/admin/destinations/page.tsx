
import type { Metadata } from "next";
import DestinationsClient from "@/components/admin/DestinationsClient";

export const metadata: Metadata = {
    title: "Manage Destinations",
    description: "Manage safari destinations from your admin dashboard.",
};

export default function AdminDestinationsPage() {
    return <DestinationsClient />;
}
