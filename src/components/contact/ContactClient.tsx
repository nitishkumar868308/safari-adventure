
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    Mail,
    MapPin,
    Phone,
    Send,
    Users,
} from "lucide-react";

const validationSchema = Yup.object({
    name: Yup.string()
        .trim()
        .min(2, "Name must be at least 2 characters")
        .max(80, "Name is too long")
        .required("Please enter your name"),
    email: Yup.string()
        .trim()
        .email("Enter a valid email address")
        .required("Please enter your email"),
    phone: Yup.string()
        .trim()
        .matches(/^[+]?[\d\s()-]{7,20}$/, "Enter a valid phone number")
        .required("Please enter your phone number"),
    destination: Yup.string().required("Please select a destination"),
    travelDate: Yup.string().required("Please select your travel date"),
    guests: Yup.number()
        .min(1, "At least 1 guest is required")
        .max(30, "For larger groups, contact us directly")
        .required("Please select the number of guests"),
    subject: Yup.string().required("Please select an enquiry type"),
    message: Yup.string()
        .trim()
        .min(10, "Please write at least 10 characters")
        .max(1500, "Message cannot exceed 1500 characters")
        .required("Please tell us about your plans"),
});

type EnquiryValues = {
    name: string;
    email: string;
    phone: string;
    destination: string;
    travelDate: string;
    guests: number;
    subject: string;
    message: string;
};

const initialValues: EnquiryValues = {
    name: "",
    email: "",
    phone: "",
    destination: "",
    travelDate: "",
    guests: 2,
    subject: "Safari Booking",
    message: "",
};

const inputClass =
    "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition placeholder:text-[var(--muted)] focus:border-[#B8873B] focus:ring-2 focus:ring-[#B8873B]/10";

export default function ContactClient() {
    const [submitting, setSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [today, setToday] = useState("");
    const formik = useFormik<EnquiryValues>({
        initialValues,
        validationSchema,
        onSubmit: async (values, helpers) => {
            setSubmitting(true);

            try {
                await new Promise((resolve) => setTimeout(resolve, 900));

                const existing = JSON.parse(
                    localStorage.getItem("safariEnquiries") || "[]"
                );

                if (!Array.isArray(existing)) {
                    throw new Error("Stored enquiry data is invalid");
                }

                const enquiry = {
                    id: `ENQ-${Date.now()}`,
                    ...values,
                    createdAt: new Date().toISOString(),
                    status: "New",
                    source: "Contact Page",
                };

                localStorage.setItem(
                    "safariEnquiries",
                    JSON.stringify([enquiry, ...existing])
                );

                helpers.resetForm();
                setSubmitted(true);
                toast.success("Your enquiry has been saved successfully!");
            } catch {
                toast.error("Unable to save your enquiry. Please try again.");
            } finally {
                setSubmitting(false);
            }
        },
    });

    const errorFor = (field: keyof EnquiryValues) =>
        formik.touched[field] && formik.errors[field]
            ? String(formik.errors[field])
            : "";




    useEffect(() => {
        setToday(new Date().toLocaleDateString("en-CA"));
    }, []);


    return (
        <main className="min-h-screen bg-[var(--background)]">

            {/* HERO */}
            <section className="relative flex min-h-[390px] items-center overflow-hidden bg-[#183D32] md:min-h-[470px]">
                <Image
                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1900&q=85"
                    alt="African safari landscape"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#10291f]/95 via-[#183D32]/75 to-[#183D32]/30" />

                <div className="container-width relative z-10 py-20 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-2xl"
                    >
                        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E8B75B]">
                            LET'S PLAN YOUR JOURNEY
                        </p>
                        <h1 className="font-heading mt-5 text-5xl leading-tight md:text-7xl">
                            Get In <span className="italic text-[#E8B75B]">Touch</span>
                        </h1>
                        <p className="mt-6 max-w-xl leading-8 text-white/75">
                            Have a question or dreaming about your next African
                            adventure? Tell us what you have in mind.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* CONTACT CONTENT */}
            <section className="container-width grid gap-10 py-16 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16 lg:py-24">

                {/* LEFT INFORMATION */}
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                        CONTACT INFORMATION
                    </p>
                    <h2 className="font-heading mt-4 text-3xl leading-tight md:text-4xl">
                        Let's make your safari dream happen.
                    </h2>
                    <p className="mt-5 text-sm leading-8 text-[var(--muted)]">
                        Share your travel ideas, questions or special
                        requirements. Send us an enquiry and start planning
                        your African adventure.
                    </p>

                    <div className="mt-9 space-y-6">
                        <div className="flex gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[#B8873B]">
                                <Mail size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Email</h3>
                                <p className="mt-1 text-sm text-[var(--muted)]">
                                    Add your official business email
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[#B8873B]">
                                <Phone size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Phone / WhatsApp</h3>
                                <p className="mt-1 text-sm text-[var(--muted)]">
                                    Add your official contact number
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[#B8873B]">
                                <MapPin size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Our Location</h3>
                                <p className="mt-1 text-sm text-[var(--muted)]">
                                    Add your office or business location
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--secondary)] text-[#B8873B]">
                                <Clock3 size={21} />
                            </div>
                            <div>
                                <h3 className="font-semibold">Enquiry Support</h3>
                                <p className="mt-1 text-sm text-[var(--muted)]">
                                    Submit your details anytime through this form
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-10 overflow-hidden rounded-2xl bg-[#183D32] p-7 text-white">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E8B75B]">
                            YOUR NEXT ADVENTURE
                        </p>
                        <h3 className="font-heading mt-3 text-2xl">
                            Africa is calling.
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-white/70">
                            Explore incredible destinations and find a safari
                            that matches your travel style.
                        </p>
                        <Link
                            href="/destinations"
                            className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#E8B75B]"
                        >
                            Explore Destinations <ArrowRight size={17} />
                        </Link>
                    </div>
                </div>

                {/* FORM */}
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm sm:p-9">
                    {submitted ? (
                        <div className="flex min-h-[550px] flex-col items-center justify-center text-center">
                            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                                <CheckCircle2 size={42} />
                            </div>
                            <h2 className="font-heading mt-7 text-3xl">
                                Thank You!
                            </h2>
                            <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
                                Your enquiry has been saved in this website
                                demo. Our contact form is ready for a future
                                backend or email integration.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSubmitted(false)}
                                className="mt-8 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-bold text-white"
                            >
                                Send Another Enquiry
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="mb-8">
                                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#B8873B]">
                                    SEND AN ENQUIRY
                                </p>
                                <h2 className="font-heading mt-3 text-3xl">
                                    Tell Us About Your Trip
                                </h2>
                                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                                    Fill in the details below and share your
                                    safari requirements with us.
                                </p>
                            </div>

                            <form onSubmit={formik.handleSubmit} noValidate className="space-y-5">
                                <div className="grid gap-5 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="name" className="text-sm font-semibold">
                                            Full Name *
                                        </label>
                                        <input
                                            id="name"
                                            name="name"
                                            placeholder="Your full name"
                                            className={inputClass}
                                            value={formik.values.name}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {errorFor("name") && <p className="mt-1.5 text-xs text-red-500">{errorFor("name")}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="text-sm font-semibold">
                                            Email Address *
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            placeholder="you@example.com"
                                            className={inputClass}
                                            value={formik.values.email}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {errorFor("email") && <p className="mt-1.5 text-xs text-red-500">{errorFor("email")}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="phone" className="text-sm font-semibold">
                                            Phone Number *
                                        </label>
                                        <input
                                            id="phone"
                                            name="phone"
                                            type="tel"
                                            placeholder="+254 ..."
                                            className={inputClass}
                                            value={formik.values.phone}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {errorFor("phone") && <p className="mt-1.5 text-xs text-red-500">{errorFor("phone")}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="destination" className="text-sm font-semibold">
                                            Preferred Destination *
                                        </label>
                                        <select
                                            id="destination"
                                            name="destination"
                                            className={inputClass}
                                            value={formik.values.destination}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        >
                                            <option value="">Select destination</option>
                                            <option value="Maasai Mara">Maasai Mara, Kenya</option>
                                            <option value="Amboseli">Amboseli, Kenya</option>
                                            <option value="Serengeti">Serengeti, Tanzania</option>
                                            <option value="Lake Nakuru">Lake Nakuru, Kenya</option>
                                            <option value="Multiple Destinations">Multiple Destinations</option>
                                            <option value="Not Decided">Not Decided Yet</option>
                                        </select>
                                        {errorFor("destination") && <p className="mt-1.5 text-xs text-red-500">{errorFor("destination")}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="travelDate" className="text-sm font-semibold">
                                            Expected Travel Date *
                                        </label>
                                        <input
                                            id="travelDate"
                                            name="travelDate"
                                            type="date"
                                            min={today}
                                            className={inputClass}
                                            value={formik.values.travelDate}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        />
                                        {errorFor("travelDate") && <p className="mt-1.5 text-xs text-red-500">{errorFor("travelDate")}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="guests" className="text-sm font-semibold">
                                            Number of Guests *
                                        </label>
                                        <select
                                            id="guests"
                                            name="guests"
                                            className={inputClass}
                                            value={formik.values.guests}
                                            onChange={formik.handleChange}
                                            onBlur={formik.handleBlur}
                                        >
                                            {Array.from({ length: 30 }, (_, index) => index + 1).map((number) => (
                                                <option key={number} value={number}>
                                                    {number} {number === 1 ? "Guest" : "Guests"}
                                                </option>
                                            ))}
                                        </select>
                                        {errorFor("guests") && <p className="mt-1.5 text-xs text-red-500">{errorFor("guests")}</p>}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="text-sm font-semibold">
                                        Enquiry Type *
                                    </label>
                                    <select
                                        id="subject"
                                        name="subject"
                                        className={inputClass}
                                        value={formik.values.subject}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    >
                                        <option value="Safari Booking">Safari Booking</option>
                                        <option value="Custom Safari">Custom Safari</option>
                                        <option value="Family Holiday">Family Holiday</option>
                                        <option value="Group Tour">Group Tour</option>
                                        <option value="General Question">General Question</option>
                                    </select>
                                    {errorFor("subject") && <p className="mt-1.5 text-xs text-red-500">{errorFor("subject")}</p>}
                                </div>

                                <div>
                                    <label htmlFor="message" className="text-sm font-semibold">
                                        Tell Us About Your Plans *
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={5}
                                        maxLength={1500}
                                        placeholder="Tell us about your preferred experience, budget, accommodation or any special requirements..."
                                        className={`${inputClass} resize-y`}
                                        value={formik.values.message}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    <div className="mt-1.5 flex justify-between gap-3">
                                        {errorFor("message") ? (
                                            <p className="text-xs text-red-500">{errorFor("message")}</p>
                                        ) : <span />}
                                        <span className="text-xs text-[var(--muted)]">
                                            {formik.values.message.length}/1500
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex w-full items-center justify-center gap-3 rounded-full bg-[var(--primary)] px-7 py-4 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {submitting ? (
                                        <>
                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                            Sending Enquiry...
                                        </>
                                    ) : (
                                        <>
                                            Send Your Enquiry <Send size={17} />
                                        </>
                                    )}
                                </button>

                                <p className="text-center text-xs leading-6 text-[var(--muted)]">
                                    This demo stores your enquiry in this
                                    browser only. It does not send an email
                                    or contact a business.
                                </p>
                            </form>
                        </>
                    )}
                </div>
            </section>
        </main>
    );
}
