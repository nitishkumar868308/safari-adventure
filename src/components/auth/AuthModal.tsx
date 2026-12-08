
"use client";

import { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    X,
    Eye,
    EyeOff,
    Mail,
    LockKeyhole,
    UserRound,
    Phone,
    ArrowRight,
    Compass,
} from "lucide-react";

type AuthModalProps = {
    isOpen: boolean;
    onClose: () => void;
};

type AuthValues = {
    name: string;
    email: string;
    phone: string;
    password: string;
    confirmPassword: string;
};

const loginSchema = Yup.object({
    email: Yup.string().trim().required("Email or phone is required"),
    password: Yup.string().min(6, "Minimum 6 characters").required("Password is required"),
});

const signupSchema = Yup.object({
    name: Yup.string().trim().min(2, "Enter your full name").required("Name is required"),
    email: Yup.string().email("Enter a valid email").required("Email is required"),
    phone: Yup.string()
        .matches(/^[0-9+\-\s()]{7,18}$/, "Enter a valid phone number")
        .required("Phone number is required"),
    password: Yup.string().min(8, "Password must be at least 8 characters").required("Password is required"),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password")], "Passwords do not match")
        .required("Please confirm your password"),
});

const initialValues: AuthValues = {
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
};

export default function AuthModal({ isOpen, onClose }: AuthModalProps) {
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (!isOpen) return;

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [isOpen, onClose]);

    useEffect(() => {
        if (isOpen) {
            setMode("login");
            setShowPassword(false);
            setShowConfirmPassword(false);
        }
    }, [isOpen]);

    if (!isOpen) return null;

    const handleSubmit = async (values: AuthValues) => {
        await new Promise((resolve) => setTimeout(resolve, 900));

        try {
            if (mode === "signup") {
                const profile = {
                    name: values.name.trim(),
                    email: values.email.trim().toLowerCase(),
                    phone: values.phone.trim(),
                };

                localStorage.setItem("safariDemoUser", JSON.stringify(profile));
                localStorage.setItem("safariDemoSession", JSON.stringify({
                    ...profile,
                    loggedInAt: new Date().toISOString(),
                }));

                toast.success("Your demo account has been created!");
            } else {
                const profile = {
                    name: values.email.includes("@")
                        ? values.email.split("@")[0]
                        : "Safari Guest",
                    email: values.email.trim().toLowerCase(),
                    phone: values.email.trim(),
                };

                localStorage.setItem("safariDemoSession", JSON.stringify({
                    ...profile,
                    loggedInAt: new Date().toISOString(),
                }));

                toast.success("Welcome back to Safari Adventures!");
            }

            onClose();
        } catch {
            toast.error("Something went wrong. Please try again.");
        }
    };

    const inputClass =
        "w-full rounded-xl border border-[var(--border)] bg-[var(--background)] py-3.5 pl-11 pr-4 text-sm text-[var(--foreground)] outline-none transition focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/15 placeholder:text-[var(--muted)]";

    const errorClass = "mt-1.5 text-xs text-red-500";

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-3 backdrop-blur-sm sm:p-5"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div className="relative my-auto grid w-full max-w-[900px] overflow-hidden rounded-[26px] border border-[var(--border)] bg-[var(--surface)] shadow-2xl md:grid-cols-2">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close authentication modal"
                    className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] transition hover:bg-[var(--background)]"
                >
                    <X size={19} />
                </button>

                <div className="relative hidden min-h-[610px] flex-col justify-between overflow-hidden bg-[#183D32] p-10 text-white md:flex">
                    <div className="absolute inset-0 opacity-25">
                        <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full border-[35px] border-white/20" />
                        <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-[45px] border-white/15" />
                    </div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-white/10">
                                <Compass size={23} />
                            </span>
                            <div>
                                <p className="font-heading text-xl font-bold tracking-wide">SAFARI</p>
                                <p className="text-[9px] tracking-[0.32em] text-white/70">ADVENTURES</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 py-12">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#E8C27A]">
                            Discover the extraordinary
                        </p>
                        <h2 className="font-heading text-4xl leading-[1.2] lg:text-[43px]">
                            Your next great adventure begins here.
                        </h2>
                        <p className="mt-6 max-w-sm text-sm leading-7 text-white/75">
                            Explore Africa's breathtaking landscapes, unforgettable wildlife
                            and experiences worth remembering.
                        </p>
                    </div>

                    <p className="relative z-10 text-xs text-white/60">
                        Explore more. Experience more. Remember forever.
                    </p>
                </div>

                <div className="flex items-center justify-center p-6 sm:p-9 md:p-10">
                    <div className="w-full max-w-[390px]">
                        <div className="mb-7 md:mt-5">
                            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                                Welcome to Safari Adventures
                            </p>
                            <h2 className="font-heading text-3xl font-semibold text-[var(--foreground)]">
                                {mode === "login" ? "Welcome back" : "Create your account"}
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                                {mode === "login"
                                    ? "Sign in to continue planning your next adventure."
                                    : "Join us and start planning your African safari."}
                            </p>
                        </div>

                        <div className="mb-7 grid grid-cols-2 rounded-xl bg-[var(--background)] p-1">
                            <button
                                type="button"
                                onClick={() => setMode("login")}
                                className={`rounded-lg py-3 text-sm font-semibold transition ${mode === "login"
                                        ? "bg-[#183D32] text-white shadow"
                                        : "text-[var(--muted)]"
                                    }`}
                            >
                                Login
                            </button>
                            <button
                                type="button"
                                onClick={() => setMode("signup")}
                                className={`rounded-lg py-3 text-sm font-semibold transition ${mode === "signup"
                                        ? "bg-[#183D32] text-white shadow"
                                        : "text-[var(--muted)]"
                                    }`}
                            >
                                Sign Up
                            </button>
                        </div>

                        <Formik
                            key={mode}
                            initialValues={initialValues}
                            validationSchema={mode === "login" ? loginSchema : signupSchema}
                            onSubmit={handleSubmit}
                        >
                            {({ errors, touched, isSubmitting }) => (
                                <Form className="space-y-4">
                                    {mode === "signup" && (
                                        <>
                                            <div>
                                                <div className="relative">
                                                    <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
                                                    <Field name="name" placeholder="Full name" className={inputClass} />
                                                </div>
                                                {touched.name && errors.name && <p className={errorClass}>{errors.name}</p>}
                                            </div>

                                            <div>
                                                <div className="relative">
                                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
                                                    <Field name="phone" placeholder="Phone number" className={inputClass} />
                                                </div>
                                                {touched.phone && errors.phone && <p className={errorClass}>{errors.phone}</p>}
                                            </div>
                                        </>
                                    )}

                                    <div>
                                        <div className="relative">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
                                            <Field
                                                name="email"
                                                type="text"
                                                placeholder={mode === "login" ? "Email or phone number" : "Email address"}
                                                className={inputClass}
                                            />
                                        </div>
                                        {touched.email && errors.email && <p className={errorClass}>{errors.email}</p>}
                                    </div>

                                    <div>
                                        <div className="relative">
                                            <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
                                            <Field
                                                name="password"
                                                type={showPassword ? "text" : "password"}
                                                placeholder="Password"
                                                className={`${inputClass} pr-12`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                aria-label="Toggle password visibility"
                                                className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                                            >
                                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                            </button>
                                        </div>
                                        {touched.password && errors.password && <p className={errorClass}>{errors.password}</p>}
                                    </div>

                                    {mode === "signup" && (
                                        <div>
                                            <div className="relative">
                                                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={18} />
                                                <Field
                                                    name="confirmPassword"
                                                    type={showConfirmPassword ? "text" : "password"}
                                                    placeholder="Confirm password"
                                                    className={`${inputClass} pr-12`}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                                    aria-label="Toggle confirm password visibility"
                                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                                                >
                                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                                </button>
                                            </div>
                                            {touched.confirmPassword && errors.confirmPassword && (
                                                <p className={errorClass}>{errors.confirmPassword}</p>
                                            )}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#183D32] px-6 py-4 text-sm font-semibold !text-white transition hover:-translate-y-0.5 hover:bg-[#245342] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                                Please wait...
                                            </>
                                        ) : (
                                            <>
                                                {mode === "login" ? "Sign In" : "Create Account"}
                                                <ArrowRight size={17} />
                                            </>
                                        )}
                                    </button>
                                </Form>
                            )}
                        </Formik>

                        <p className="mt-6 text-center text-xs leading-5 text-[var(--muted)]">
                            By continuing, you agree to our{" "}
                            <a href="/terms" className="font-semibold text-[var(--accent)] hover:underline">Terms</a>
                            {" "}and{" "}
                            <a href="/privacy" className="font-semibold text-[var(--accent)] hover:underline">Privacy Policy</a>.
                        </p>

                        <p className="mt-4 text-center text-[10px] leading-5 text-[var(--muted)]">
                            Demo authentication only. Do not use a real or reused password.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
