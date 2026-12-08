
import type { Metadata } from "next";
import PackagesClient from "@/components/admin/PackagesClient";

export const metadata: Metadata = {
    title: "Manage Safari Packages",
    description: "Add and manage safari tour packages.",
};

export default function AdminPackagesPage() {
    return <PackagesClient />;
}
