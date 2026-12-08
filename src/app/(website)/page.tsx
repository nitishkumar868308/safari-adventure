
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Destinations from "@/components/home/Destinations";
import FeaturedPackages from "@/components/home/FeaturedPackages";
import ExperienceBanner from "@/components/home/ExperienceBanner";
import Testimonials from "@/components/home/Testimonials";
import SafariSearch from "@/components/home/SafariSearch";

export default function HomePage() {
    return (
        <>
            <Header />

            <main>
                <Hero />
                 <SafariSearch />
                <Intro />
                <Destinations />
                <FeaturedPackages />
                <ExperienceBanner />
                <Testimonials />
            </main>

            <Footer />
        </>
    );
}
