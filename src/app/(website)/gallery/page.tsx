
import type { Metadata } from "next";
import GalleryClient from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
    title: "Safari Gallery | African Wildlife & Landscapes",
    description:
        "Explore our African safari photography gallery featuring wildlife, landscapes and safari experiences."
};

export default function GalleryPage() {
    return <GalleryClient />;
}
