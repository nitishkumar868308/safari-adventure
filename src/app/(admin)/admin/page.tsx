
import type { Metadata } from "next";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
    title: "Admin Dashboard",
    description: "Manage safari website bookings, enquiries and destinations.",
};

export default function AdminPage() {
    return <AdminDashboardClient />;
}
