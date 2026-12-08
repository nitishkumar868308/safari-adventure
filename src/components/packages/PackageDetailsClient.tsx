
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    Clock3,
    MapPin,
    Minus,
    Plus,
    Star,
    Users,
    X,
} from "lucide-react";


import { useSafariPackages } from "@/hooks/useSafariPackages";
import { packageDetails } from "@/data/packageDetails";


const validationSchema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string().trim().min(7, "Enter a valid phone number").required("Phone is required"),
    travelDate: Yup.string().required("Select your travel date"),
    guests: Yup.number().min(1, "At least 1 traveller is required").max(30, "Maximum 30 travellers").required(),
    message: Yup.string().max(500, "Maximum 500 characters"),
});


export default function PackageDetailsClient({ id }: { id: number }) {
    const { packages, loading } = useSafariPackages();

    const safari = packages.find((item) => item.id === id);
    const details = packageDetails[id];


    const [activeImage, setActiveImage] = useState(0);
    const [bookingOpen, setBookingOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState<number | null>(0);
    const [today, setToday] = useState("");

     useEffect(() => {
        setToday(new Date().toISOString().split("T")[0]);
    }, []);



    if (loading) {
        return (
            <div className="flex min-h-[65vh] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-4 border-[var(--border)] border-t-[var(--primary)]" />
            </div>
        );
    }

    if (!safari) {
        return (

            <div className="container-width flex min-h-[65vh] flex-col items-center justify-center text-center">
                <h1 className="font-heading text-4xl">Safari not found</h1>
                <p className="mt-3 text-sm text-[var(--muted)]">
                    This safari package may no longer be available.
                </p>
                <Link href="/packages" className="mt-6 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white">
                    Browse Safaris
                </Link>
            </div>
        );
    }

    const images = [
        safari.image,
        ...(details?.gallery || []),
    ].filter((image, index, array) => array.indexOf(image) === index);

    const highlights = details?.highlights || [
        `Explore the beautiful landscapes of ${safari.location}`,
        "Enjoy memorable wildlife viewing opportunities",
        "Experience an unforgettable African safari",
        "Travel with a carefully planned safari itinerary",
    ];

    const itinerary = details?.itinerary || [
        {
            day: "Day 1",
            title: "Arrival and Safari Experience",
            description:
                safari.description ||
                `Begin your adventure in ${safari.location}. Enjoy the surroundings and prepare for your safari experience.`,
        },
    ];

    const included = details?.included || [
        "Safari experience as described in the package",
        "Travel planning assistance",
        "Pre-trip booking coordination",
    ];

    const excluded = details?.excluded || [
        "International flights",
        "Personal expenses",
        "Travel insurance",
        "Additional activities not mentioned in the package",
    ];

    const faqs = details?.faqs || [
        {
            question: "How can I book this safari?",
            answer: "Submit the booking enquiry form with your travel details. Our team can follow up with availability and a final quotation.",
        },
        {
            question: "Can I customise this safari?",
            answer: "You can mention your preferences in the enquiry form. Customisation will depend on availability and the final itinerary.",
        },
        {
            question: "Is the displayed price final?",
            answer: "The displayed price is indicative. Final pricing and availability require confirmation.",
        },
    ];

    

   
    return (
        <div className="min-h-screen bg-[var(--background)]">
            <section className="bg-[#183d32] pb-12 pt-10 text-white md:pb-16">
                <div className="container-width">
                    <Link href="/packages" className="inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-white">
                        <ArrowLeft size={16} /> All Safaris
                    </Link>

                    <div className="mt-9 max-w-3xl">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#e7bd73]">
                            {safari.category}
                        </p>
                        <h1 className="mt-4 font-heading text-4xl leading-tight md:text-6xl">
                            {safari.name}
                        </h1>
                        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/70 md:text-base">

                            {details?.subtitle || safari.description || "Explore this unforgettable safari experience."}

                        </p>

                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/80">
                            <span className="flex items-center gap-2"><MapPin size={16} />{safari.location}</span>
                            <span className="flex items-center gap-2"><Clock3 size={16} />{safari.duration}</span>
                            <span className="flex items-center gap-2"><Star size={16} className="fill-[#e7bd73] text-[#e7bd73]" />{safari.rating} ({safari.reviews} reviews)</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="container-width py-10 md:py-14">
                <div className="grid gap-3 md:grid-cols-[1.6fr_1fr]">
                    <div className="relative min-h-[280px] overflow-hidden rounded-2xl bg-[#e8e2d5] md:min-h-[470px]">
                        <Image
                            src={images[activeImage]}
                            alt={`${safari.name} safari photograph ${activeImage + 1}`}
                            fill
                            priority
                            sizes="(max-width: 768px) 100vw, 65vw"
                            className="object-contain"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
                        {images.slice(1, 3).map((image, index) => (
                            <button
                                key={image}
                                type="button"
                                onClick={() => setActiveImage(index + 1)}
                                className={`relative min-h-[135px] overflow-hidden rounded-2xl bg-[#e8e2d5] md:min-h-0 ${activeImage === index + 1 ? "ring-2 ring-[#d5a34a]" : ""}`}
                            >
                                <Image
                                    src={image}
                                    alt={`${safari.name} gallery ${index + 1}`}
                                    fill
                                    sizes="(max-width: 768px) 50vw, 35vw"
                                    className="object-contain"
                                />
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                    {images.map((image, index) => (
                        <button
                            key={`${image}-${index}`}
                            type="button"
                            onClick={() => setActiveImage(index)}
                            aria-label={`Show image ${index + 1}`}
                            className={`relative h-16 w-20 overflow-hidden rounded-lg bg-[#e8e2d5] ${activeImage === index ? "ring-2 ring-[#183d32]" : "opacity-65 hover:opacity-100"}`}
                        >
                            <Image src={image} alt="" fill sizes="80px" className="object-contain" />
                        </button>
                    ))}
                </div>
            </section>

            <section className="container-width grid items-start gap-10 pb-20 lg:grid-cols-[1fr_350px]">
                <div className="min-w-0 space-y-12">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bb8c45]">The experience</p>
                        <h2 className="mt-3 font-heading text-3xl md:text-4xl">About this safari</h2>
                        <p className="mt-5 max-w-3xl text-sm leading-8 text-[var(--muted)]">{details?.overview || safari.description || `Discover the amazing safari experience at ${safari.location}.`}</p>

                        <div className="mt-7 grid gap-4 sm:grid-cols-2">
                            {highlights.map((item) => (
                                <div key={item} className="flex items-start gap-3 text-sm">
                                    <span className="mt-0.5 rounded-full bg-[#d5a34a]/15 p-1 text-[#bb8c45]"><Check size={15} /></span>
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bb8c45]">Your journey</p>
                        <h2 className="mt-3 font-heading text-3xl md:text-4xl">Safari itinerary</h2>
                        <div className="mt-7 space-y-4">
                            {itinerary.map((day, index) => (
                                <div key={day.day} className="relative flex gap-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6">
                                    <div className="flex shrink-0 flex-col items-center">
                                        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#183d32] text-xs font-bold text-white">
                                            {index + 1}
                                        </span>
                                        {index !== itinerary.length - 1 && <span className="mt-2 h-full w-px bg-[var(--border)]" />}
                                    </div>
                                    <div className="pb-2">
                                        <p className="text-xs font-bold uppercase tracking-wider text-[#bb8c45]">{day.day}</p>
                                        <h3 className="mt-2 font-heading text-xl">{day.title}</h3>
                                        <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{day.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="grid gap-8 sm:grid-cols-2">
                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                            <h3 className="font-heading text-2xl">What’s included</h3>
                            <ul className="mt-5 space-y-3">
                                {included.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm text-[var(--muted)]">
                                        <Check size={17} className="shrink-0 text-green-600" />{item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                            <h3 className="font-heading text-2xl">Not included</h3>
                            <ul className="mt-5 space-y-3">
                                {excluded.map((item) => (
                                    <li key={item} className="flex gap-3 text-sm text-[var(--muted)]">
                                        <X size={17} className="shrink-0 text-red-500" />{item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#bb8c45]">Need to know</p>
                        <h2 className="mt-3 font-heading text-3xl md:text-4xl">Frequently asked questions</h2>
                        <div className="mt-6 space-y-3">
                            {faqs.map((faq, index) => (
                                <div key={faq.question} className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                                    <button
                                        type="button"
                                        onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                        className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold"
                                    >
                                        {faq.question}
                                        {openFaq === index ? <Minus size={18} /> : <Plus size={18} />}
                                    </button>
                                    {openFaq === index && (
                                        <p className="px-5 pb-5 text-sm leading-7 text-[var(--muted)]">{faq.answer}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <aside className="lg:sticky lg:top-28">
                    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
                        <p className="text-xs text-[var(--muted)]">Starting from</p>
                        <p className="mt-1 font-heading text-4xl">${safari.price.toLocaleString("en-US")}</p>
                        <p className="mt-1 text-xs text-[var(--muted)]">Per person · Sample price</p>
                        <div className="my-6 space-y-4 border-y border-[var(--border)] py-5 text-sm">
                            <p className="flex items-center gap-3"><CalendarDays size={17} className="text-[#bb8c45]" />{safari.duration}</p>
                            <p className="flex items-center gap-3"><MapPin size={17} className="text-[#bb8c45]" />{safari.location}</p>
                            <p className="flex items-center gap-3"><Users size={17} className="text-[#bb8c45]" />Private enquiry available</p>
                        </div>

                        <Link
                            href={`/booking?package=${safari.id}`}
                            className="flex w-full items-center justify-center gap-2 rounded-full bg-[#183d32] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#285847]"
                        >
                            Enquire & Book <ArrowRight size={17} />
                        </Link>

                        <p className="mt-4 text-center text-xs leading-6 text-[var(--muted)]">
                            Send your travel details. Our team can follow up with availability and a final quote.
                        </p>
                    </div>
                </aside>
            </section>

            {bookingOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-4">
                    <div className="my-auto w-full max-w-xl rounded-2xl bg-[var(--surface)] p-6 shadow-2xl md:p-8">
                        <div className="mb-6 flex items-start justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-widest text-[#bb8c45]">Start your journey</p>
                                <h2 className="mt-2 font-heading text-3xl">Safari enquiry</h2>
                                <p className="mt-2 text-sm text-[var(--muted)]">{safari.name}</p>
                            </div>
                            <button type="button" onClick={() => setBookingOpen(false)} className="rounded-full border border-[var(--border)] p-2" aria-label="Close booking form">
                                <X size={19} />
                            </button>
                        </div>

                        <Formik
                            initialValues={{
                                name: "",
                                email: "",
                                phone: "",
                                travelDate: "",
                                guests: 2,
                                message: "",
                            }}
                            validationSchema={validationSchema}
                            onSubmit={async (values, { setSubmitting, resetForm }) => {
                                try {
                                    await new Promise((resolve) => setTimeout(resolve, 700));
                                    const existing = JSON.parse(localStorage.getItem("safariEnquiries") || "[]");
                                    const enquiry = {
                                        ...values,
                                        packageId: safari.id,
                                        packageName: safari.name,
                                        createdAt: new Date().toISOString(),
                                        status: "New",
                                    };
                                    localStorage.setItem("safariEnquiries", JSON.stringify([enquiry, ...existing]));
                                    toast.success("Your safari enquiry has been saved!");
                                    resetForm();
                                    setBookingOpen(false);
                                } catch {
                                    toast.error("Could not save your enquiry. Please try again.");
                                } finally {
                                    setSubmitting(false);
                                }
                            }}
                        >
                            {({ isSubmitting }) => (
                                <Form className="space-y-4">
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <label className="text-sm font-medium">
                                            Full name
                                            <Field name="name" placeholder="Your name" className="mt-2 h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm outline-none focus:border-[#bb8c45]" />
                                            <ErrorMessage name="name" component="p" className="mt-1 text-xs text-red-500" />
                                        </label>
                                        <label className="text-sm font-medium">
                                            Email address
                                            <Field name="email" type="email" placeholder="you@example.com" className="mt-2 h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm outline-none focus:border-[#bb8c45]" />
                                            <ErrorMessage name="email" component="p" className="mt-1 text-xs text-red-500" />
                                        </label>
                                        <label className="text-sm font-medium">
                                            Phone number
                                            <Field name="phone" type="tel" placeholder="+254..." className="mt-2 h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm outline-none focus:border-[#bb8c45]" />
                                            <ErrorMessage name="phone" component="p" className="mt-1 text-xs text-red-500" />
                                        </label>
                                        <label className="text-sm font-medium">
                                            Preferred travel date
                                            <Field name="travelDate" type="date" min={today} className="mt-2 h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm outline-none focus:border-[#bb8c45]" />
                                            <ErrorMessage name="travelDate" component="p" className="mt-1 text-xs text-red-500" />
                                        </label>
                                    </div>

                                    <label className="block text-sm font-medium">
                                        Number of travellers
                                        <Field name="guests" type="number" min="1" max="30" className="mt-2 h-12 w-full rounded-xl border border-[var(--border)] bg-transparent px-4 text-sm outline-none focus:border-[#bb8c45]" />
                                        <ErrorMessage name="guests" component="p" className="mt-1 text-xs text-red-500" />
                                    </label>

                                    <label className="block text-sm font-medium">
                                        Additional requirements
                                        <Field as="textarea" name="message" rows={3} placeholder="Tell us about your preferences..." className="mt-2 w-full resize-y rounded-xl border border-[var(--border)] bg-transparent p-4 text-sm outline-none focus:border-[#bb8c45]" />
                                        <ErrorMessage name="message" component="p" className="mt-1 text-xs text-red-500" />
                                    </label>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#183d32] px-6 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting ? (
                                            <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> Saving enquiry...</>
                                        ) : "Submit enquiry"}
                                    </button>
                                    <p className="text-center text-xs text-[var(--muted)]">
                                        Demo only: your enquiry is stored in this browser, not sent to a server.
                                    </p>
                                </Form>
                            )}
                        </Formik>
                    </div>
                </div>
            )}
        </div>
    );
}
