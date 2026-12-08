
import type { Metadata } from "next";
import EnquiriesClient from "@/components/admin/EnquiriesClient";

export const metadata: Metadata = {
    title: "Customer Enquiries",
    description: "Manage safari customer enquiries.",
};

export default function EnquiriesPage() {
    return <EnquiriesClient />;
}
