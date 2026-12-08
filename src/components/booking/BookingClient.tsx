
"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    Check,
    CheckCircle2,
    Clock3,
    Compass,
    CreditCard,
    MapPin,
    Minus,
    Plus,
    ShieldCheck,
    Users,
} from "lucide-react";
import { useSearchParams } from "next/navigation";

import { useSafariPackages } from "@/hooks/useSafariPackages";


type BookingValues = {
    packageId: string;
    travelDate: string;
    guests: number;
    fullName: string;
    email: string;
    phone: string;
    country: string;
    specialRequests: string;
};

const steps = [
    { title: "Your Safari", subtitle: "Choose your experience" },
    { title: "Your Details", subtitle: "Tell us about yourself" },
    { title: "Review", subtitle: "Confirm your request" },
];

const today = new Date().toISOString().split("T")[0];

const validationSchemas = [
    Yup.object({
        packageId: Yup.string().required("Please select a safari package"),
        travelDate: Yup.string()
            .required("Please select your travel date")
            .test("future-date", "Travel date must be in the future", (value) => {
                return !value || value >= today;
            }),
        guests: Yup.number()
            .min(1, "At least 1 guest is required")
            .max(20, "Maximum 20 guests are allowed")
            .required("Please select number of guests"),
    }),
    Yup.object({
        fullName: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
        email: Yup.string().email("Enter a valid email").required("Email is required"),
        phone: Yup.string()
            .matches(/^[+]?[\d\s()-]{7,20}$/, "Enter a valid phone number")
            .required("Phone number is required"),
        country: Yup.string().required("Please select your country"),
        specialRequests: Yup.string().max(1000, "Maximum 1000 characters"),
    }),
    Yup.object({}),
];

function FieldError({ name }: { name: string }) {
    return (
        <ErrorMessage name={name}>
            {(message) => <p className="mt-1.5 text-xs text-red-500">{message}</p>}
        </ErrorMessage>
    );
}


function BookingContent() {
    const searchParams = useSearchParams();
    const initialPackage = searchParams.get("package") || "";

    const { packages, loading: packagesLoading } = useSafariPackages();


    const [step, setStep] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [bookingReference, setBookingReference] = useState("");
    const [completed, setCompleted] = useState(false);


    const initialValues: BookingValues = {
        packageId: packages.some((pkg) => String(pkg.id) === initialPackage)
            ? initialPackage
            : "",
        travelDate: "",
        guests: 2,
        fullName: "",
        email: "",
        phone: "",
        country: "",
        specialRequests: "",
    };


    const inputClass =
        "mt-2 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-4 py-3.5 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)]";

    const submitBooking = async (values: BookingValues) => {
        setIsSubmitting(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 1100));


            const pkg = packages.find(
                (item) => String(item.id) === values.packageId
            );


            const reference = `SAF-${Date.now().toString().slice(-8)}`;

            const booking = {
                ...values,
                bookingReference: reference,
                packageName: pkg?.name || "Safari Package",
                packagePrice: pkg?.price || 0,
                estimatedTotal: (pkg?.price || 0) * values.guests,
                status: "Pending",
                createdAt: new Date().toISOString(),
            };

            const existing = JSON.parse(
                localStorage.getItem("safariBookings") || "[]"
            );

            localStorage.setItem(
                "safariBookings",
                JSON.stringify([booking, ...existing])
            );

            setBookingReference(reference);
            setCompleted(true);
            toast.success("Your safari request has been submitted!");
        } catch {
            toast.error("Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (completed) {
        return (
            <section className="flex min-h-[75vh] items-center justify-center px-5 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center shadow-xl md:p-12"
                >
                    <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500/10">
                        <CheckCircle2 size={42} className="text-emerald-500" />
                    </div>
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
                        Request received
                    </p>
                    <h1 className="font-heading text-4xl text-[var(--foreground)] md:text-5xl">
                        Your adventure begins here.
                    </h1>
                    <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[var(--muted)]">
                        Thank you for choosing us. Your demo booking request has been saved.
                        This is not a confirmed reservation or payment.
                    </p>
                    <div className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--background)] p-5">
                        <p className="text-xs uppercase tracking-widest text-[var(--muted)]">
                            Booking reference
                        </p>
                        <p className="mt-2 text-2xl font-bold tracking-wider text-[var(--primary)]">
                            {bookingReference}
                        </p>
                    </div>
                    <div className="flex flex-col justify-center gap-3 sm:flex-row">
                        <Link
                            href="/packages"
                            className="rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
                        >
                            Explore More Safaris
                        </Link>
                        <Link
                            href="/"
                            className="rounded-full border border-[var(--border)] px-7 py-3.5 text-sm font-semibold"
                        >
                            Back to Home
                        </Link>
                    </div>
                </motion.div>
            </section>
        );
    }

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchemas[step]}
            onSubmit={async (values, helpers) => {
                if (step < 2) {
                    setStep((current) => current + 1);
                    helpers.setTouched({});
                    return;
                }
                await submitBooking(values);
            }}
            enableReinitialize
        >
            {({ values, setFieldValue, validateForm, setTouched, submitForm }) => {

                const currentPackage = packages.find(
                    (pkg) => String(pkg.id) === values.packageId
                );

                const estimatedTotal = (currentPackage?.price || 0) * values.guests;

                const goNext = async () => {
                    const errors = await validateForm();
                    const fieldsByStep: (keyof BookingValues)[][] = [
                        ["packageId", "travelDate", "guests"],
                        ["fullName", "email", "phone", "country", "specialRequests"],
                        [],
                    ];

                    const fields = fieldsByStep[step];
                    const relevantErrors = fields.filter((field) => errors[field]);

                    if (relevantErrors.length) {
                        const touched: Record<string, boolean> = {};
                        relevantErrors.forEach((field) => {
                            touched[field] = true;
                        });
                        setTouched(touched);
                        toast.error("Please check the highlighted fields.");
                        return;
                    }

                    setStep((current) => current + 1);
                };

                return (
                    <div>
                        <section className="relative flex min-h-[340px] items-center overflow-hidden bg-[#183D32]">
                            <div className="absolute inset-0">
                                <Image
                                    src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=2000&q=85"
                                    alt="African safari landscape"
                                    fill
                                    priority
                                    sizes="100vw"
                                    className="object-cover opacity-35"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-[#10271f] via-[#183d32]/80 to-transparent" />
                            </div>
                            <div className="container-width relative z-10 py-20">
                                <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-[#e3b75e]">
                                    Your journey starts here
                                </p>
                                <h1 className="max-w-2xl font-heading text-5xl leading-tight text-white md:text-6xl">
                                    Plan Your African Safari
                                </h1>
                                <p className="mt-5 max-w-xl text-sm leading-7 text-white/75 md:text-base">
                                    A remarkable journey deserves thoughtful planning.
                                    Tell us what you have in mind.
                                </p>
                            </div>
                        </section>

                        <section className="section-padding">
                            <div className="container-width">
                                <div className="mx-auto max-w-5xl">
                                    <div className="mb-10 grid grid-cols-3 gap-3">
                                        {steps.map((item, index) => (
                                            <div key={item.title}>
                                                <div className={`mb-3 h-1.5 rounded-full ${index <= step ? "bg-[var(--accent)]" : "bg-[var(--border)]"}`} />
                                                <div className="flex items-center gap-2">
                                                    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold ${index <= step ? "bg-[var(--primary)] text-white" : "bg-[var(--secondary)] text-[var(--foreground)]"}`}>
                                                        {index < step ? <Check size={14} /> : index + 1}
                                                    </span>
                                                    <div>
                                                        <p className="text-xs font-bold sm:text-sm">{item.title}</p>
                                                        <p className="hidden text-xs text-[var(--muted)] sm:block">{item.subtitle}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
                                        <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-9">
                                            <AnimatePresence mode="wait">
                                                <motion.div
                                                    key={step}
                                                    initial={{ opacity: 0, x: 18 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, x: -18 }}
                                                    transition={{ duration: 0.25 }}
                                                >
                                                    {step === 0 && (
                                                        <>
                                                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Step 01</p>
                                                            <h2 className="font-heading text-3xl">Choose your safari</h2>
                                                            <p className="mt-2 text-sm text-[var(--muted)]">Select the experience you would love to explore.</p>

                                                            <div className="mt-8 space-y-4">

                                                                {packages.map((pkg) => (

                                                                    <button
                                                                        type="button"
                                                                        key={pkg.id}
                                                                        onClick={() => setFieldValue("packageId", String(pkg.id))}
                                                                        className={`flex w-full flex-col gap-4 rounded-2xl border p-4 text-left transition sm:flex-row ${values.packageId === String(pkg.id) ? "border-[var(--accent)] bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]" : "border-[var(--border)] hover:border-[var(--accent)]"}`}
                                                                    >
                                                                        <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-xl bg-[var(--secondary)] sm:w-36">
                                                                            <Image
                                                                                src={pkg.image}
                                                                                alt={pkg.name}
                                                                                fill
                                                                                sizes="(max-width: 640px) 100vw, 144px"
                                                                                className="object-contain"
                                                                            />
                                                                        </div>
                                                                        <div className="flex flex-1 items-center justify-between gap-3">
                                                                            <div>
                                                                                <h3 className="font-heading text-xl">{pkg.name}</h3>
                                                                                <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]"><MapPin size={13} />{pkg.location}</p>
                                                                                <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]"><Clock3 size={13} />{pkg.duration}</p>
                                                                                <p className="mt-3 font-bold text-[var(--primary)]">${pkg.price.toLocaleString()} <span className="text-xs font-normal text-[var(--muted)]">/ person</span></p>
                                                                            </div>
                                                                            <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${values.packageId === String(pkg.id) ? "border-[var(--primary)] bg-[var(--primary)] text-white" : "border-[var(--border)]"}`}>
                                                                                {values.packageId === String(pkg.id) && <Check size={14} />}
                                                                            </span>
                                                                        </div>
                                                                    </button>
                                                                ))}


                                                                {!packagesLoading && packages.length === 0 && (
                                                                    <div className="rounded-2xl border border-dashed border-[var(--border)] bg-[var(--background)] p-8 text-center">
                                                                        <Compass size={32} className="mx-auto text-[var(--muted)]" />
                                                                        <h3 className="mt-4 font-heading text-xl">
                                                                            No Safari Packages Available
                                                                        </h3>
                                                                        <p className="mt-2 text-sm text-[var(--muted)]">
                                                                            Please check back later or contact our team for assistance.
                                                                        </p>
                                                                        <Link
                                                                            href="/contact"
                                                                            className="mt-5 inline-flex rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
                                                                        >
                                                                            Contact Us
                                                                        </Link>
                                                                    </div>
                                                                )}

                                                            </div>
                                                            <FieldError name="packageId" />

                                                            <div className="mt-8 grid gap-5 sm:grid-cols-2">
                                                                <div>
                                                                    <label className="text-sm font-semibold">Preferred travel date</label>
                                                                    <div className="relative">
                                                                        <CalendarDays className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={17} />
                                                                        <Field
                                                                            name="travelDate"
                                                                            type="date"
                                                                            min={today}
                                                                            className={`${inputClass} pl-11`}
                                                                        />
                                                                    </div>
                                                                    <FieldError name="travelDate" />
                                                                </div>
                                                                <div>
                                                                    <label className="text-sm font-semibold">Number of guests</label>
                                                                    <div className="mt-2 flex h-[50px] items-center justify-between rounded-xl border border-[var(--border)] px-4">
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setFieldValue("guests", Math.max(1, values.guests - 1))}
                                                                            className="rounded-full p-2 hover:bg-[var(--secondary)]"
                                                                            aria-label="Decrease guests"
                                                                        ><Minus size={15} /></button>
                                                                        <span className="flex items-center gap-2 text-sm font-semibold"><Users size={16} />{values.guests} Guests</span>
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => setFieldValue("guests", Math.min(20, values.guests + 1))}
                                                                            className="rounded-full p-2 hover:bg-[var(--secondary)]"
                                                                            aria-label="Increase guests"
                                                                        ><Plus size={15} /></button>
                                                                    </div>
                                                                    <FieldError name="guests" />
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}

                                                    {step === 1 && (
                                                        <>
                                                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Step 02</p>
                                                            <h2 className="font-heading text-3xl">Your details</h2>
                                                            <p className="mt-2 text-sm text-[var(--muted)]">Share your contact information for this booking request.</p>

                                                            <div className="mt-8 grid gap-5 sm:grid-cols-2">
                                                                <div className="sm:col-span-2">
                                                                    <label className="text-sm font-semibold">Full name *</label>
                                                                    <Field name="fullName" placeholder="Enter your full name" className={inputClass} />
                                                                    <FieldError name="fullName" />
                                                                </div>
                                                                <div>
                                                                    <label className="text-sm font-semibold">Email address *</label>
                                                                    <Field name="email" type="email" placeholder="you@example.com" className={inputClass} />
                                                                    <FieldError name="email" />
                                                                </div>
                                                                <div>
                                                                    <label className="text-sm font-semibold">Phone number *</label>
                                                                    <Field name="phone" placeholder="+254 700 000 000" className={inputClass} />
                                                                    <FieldError name="phone" />
                                                                </div>
                                                                <div className="sm:col-span-2">
                                                                    <label className="text-sm font-semibold">Country of residence *</label>
                                                                    <Field as="select" name="country" className={inputClass}>
                                                                        <option value="">Select your country</option>
                                                                        <option value="Kenya">Kenya</option>
                                                                        <option value="United States">United States</option>
                                                                        <option value="United Kingdom">United Kingdom</option>
                                                                        <option value="India">India</option>
                                                                        <option value="Australia">Australia</option>
                                                                        <option value="Canada">Canada</option>
                                                                        <option value="Germany">Germany</option>
                                                                        <option value="France">France</option>
                                                                        <option value="Other">Other</option>
                                                                    </Field>
                                                                    <FieldError name="country" />
                                                                </div>
                                                                <div className="sm:col-span-2">
                                                                    <label className="text-sm font-semibold">Special requests <span className="font-normal text-[var(--muted)]">(Optional)</span></label>
                                                                    <Field
                                                                        as="textarea"
                                                                        name="specialRequests"
                                                                        rows={4}
                                                                        placeholder="Dietary preferences, accommodation requests, interests..."
                                                                        className={`${inputClass} resize-y`}
                                                                    />
                                                                    <FieldError name="specialRequests" />
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}

                                                    {step === 2 && (
                                                        <>
                                                            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]">Step 03</p>
                                                            <h2 className="font-heading text-3xl">Review your request</h2>
                                                            <p className="mt-2 text-sm text-[var(--muted)]">Please check your details before submitting.</p>

                                                            <div className="mt-8 space-y-5">
                                                                <div className="rounded-2xl bg-[var(--background)] p-5">
                                                                    <h3 className="mb-4 font-semibold">Safari details</h3>
                                                                    <div className="space-y-3 text-sm">
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Package</span><span className="text-right font-semibold">{currentPackage?.name}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Destination</span><span className="text-right">{currentPackage?.location}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Duration</span><span>{currentPackage?.duration}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Travel date</span><span>{values.travelDate}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Guests</span><span>{values.guests}</span></div>
                                                                    </div>
                                                                </div>

                                                                <div className="rounded-2xl bg-[var(--background)] p-5">
                                                                    <h3 className="mb-4 font-semibold">Contact details</h3>
                                                                    <div className="space-y-3 text-sm">
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Name</span><span className="text-right">{values.fullName}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Email</span><span className="break-all text-right">{values.email}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Phone</span><span>{values.phone}</span></div>
                                                                        <div className="flex justify-between gap-4"><span className="text-[var(--muted)]">Country</span><span>{values.country}</span></div>
                                                                    </div>
                                                                    {values.specialRequests && <p className="mt-4 border-t border-[var(--border)] pt-4 text-sm text-[var(--muted)]">{values.specialRequests}</p>}
                                                                </div>

                                                                <div className="rounded-2xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 p-5">
                                                                    <div className="flex justify-between text-sm"><span>Price per person</span><span>${(currentPackage?.price || 0).toLocaleString()}</span></div>
                                                                    <div className="mt-2 flex justify-between text-sm"><span>Number of guests</span><span>× {values.guests}</span></div>
                                                                    <div className="mt-4 flex justify-between border-t border-[var(--accent)]/30 pt-4">
                                                                        <span className="font-semibold">Estimated package total</span>
                                                                        <span className="text-xl font-bold">${estimatedTotal.toLocaleString()}</span>
                                                                    </div>
                                                                    <p className="mt-2 text-xs text-[var(--muted)]">Indicative estimate only. Final pricing and availability require confirmation.</p>
                                                                </div>
                                                            </div>
                                                        </>
                                                    )}
                                                </motion.div>
                                            </AnimatePresence>

                                            <div className="mt-9 flex flex-col-reverse justify-between gap-3 border-t border-[var(--border)] pt-6 sm:flex-row">
                                                <button
                                                    type="button"
                                                    onClick={() => setStep((current) => Math.max(0, current - 1))}
                                                    disabled={step === 0 || isSubmitting}
                                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold transition hover:bg-[var(--background)] disabled:invisible"
                                                >
                                                    <ArrowLeft size={16} /> Back
                                                </button>

                                                {step < 2 ? (
                                                    <button
                                                        type="button"
                                                        onClick={goNext}
                                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
                                                    >
                                                        Continue <ArrowRight size={16} />
                                                    </button>
                                                ) : (
                                                    <button
                                                        type="button"
                                                        disabled={isSubmitting}
                                                        onClick={submitForm}
                                                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                                                    >
                                                        {isSubmitting ? (
                                                            <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                                        ) : <CheckCircle2 size={17} />}
                                                        {isSubmitting ? "Submitting..." : "Submit Booking Request"}
                                                    </button>
                                                )}
                                            </div>
                                        </div>

                                        <aside className="h-fit rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6">
                                            <div className="mb-5 flex items-center gap-2">
                                                <Compass className="text-[var(--accent)]" size={20} />
                                                <h3 className="font-heading text-2xl">Your journey</h3>
                                            </div>

                                            {currentPackage ? (
                                                <>
                                                    <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-xl bg-[var(--secondary)]">
                                                        <Image
                                                            src={currentPackage.image}
                                                            alt={currentPackage.name}
                                                            fill
                                                            sizes="(max-width: 1024px) 100vw, 320px"
                                                            className="object-contain"
                                                        />
                                                    </div>
                                                    <h4 className="font-heading text-xl">{currentPackage.name}</h4>
                                                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]"><MapPin size={13} />{currentPackage.location}</p>
                                                    <p className="mt-2 flex items-center gap-1.5 text-xs text-[var(--muted)]"><Clock3 size={13} />{currentPackage.duration}</p>
                                                    <div className="my-5 border-t border-[var(--border)]" />
                                                    <div className="flex justify-between text-sm"><span className="text-[var(--muted)]">Guests</span><span>{values.guests}</span></div>
                                                    <div className="mt-3 flex justify-between text-sm"><span className="text-[var(--muted)]">Price / person</span><span>${currentPackage.price.toLocaleString()}</span></div>
                                                    <div className="mt-4 flex justify-between border-t border-[var(--border)] pt-4 font-bold"><span>Estimate</span><span>${estimatedTotal.toLocaleString()}</span></div>
                                                </>
                                            ) : (
                                                <div className="rounded-xl bg-[var(--background)] p-5 text-center text-sm text-[var(--muted)]">
                                                    Select a safari package to see your journey summary.
                                                </div>
                                            )}

                                            <div className="mt-6 space-y-3 border-t border-[var(--border)] pt-5">
                                                <p className="flex items-center gap-2 text-xs text-[var(--muted)]"><ShieldCheck size={16} className="text-[var(--accent)]" /> No payment is collected here</p>
                                                <p className="flex items-center gap-2 text-xs text-[var(--muted)]"><CreditCard size={16} className="text-[var(--accent)]" /> Pricing is an estimate</p>
                                            </div>
                                        </aside>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                );
            }}
        </Formik>
    );
}

export default function BookingClient() {
    return (
        <BookingContent />
    );
}
