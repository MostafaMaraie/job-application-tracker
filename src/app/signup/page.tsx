"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
    Target,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
    CheckCircle,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const PERKS = [
    "Unlimited application tracking",
    "Analytics & success rate insights",
    "Smart calendar & reminders",
    "One-click CSV export",
];

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function validate() {
        if (!name.trim()) return "Please enter your name.";
        if (!email.trim()) return "Please enter your email.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email.";
        if (password.length < 8) return "Password must be at least 8 characters.";
        return null;
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        const err = validate();
        if (err) { setError(err); return; }
        setError("");
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1200));
        setLoading(false);
        router.push("/dashboard");
    }

    return (
        <div className="min-h-screen flex" style={{ background: "var(--background)" }}>
            {/* Left panel */}
            <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, #4C1D95 0%, #1E1B4B 100%)" }}
            >
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            "radial-gradient(circle at 30% 20%, white 1px, transparent 1px), radial-gradient(circle at 70% 80%, white 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                            <Target className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white">trackr</span>
                    </Link>
                </div>

                <div className="relative z-10 space-y-6">
                    <div>
                        <h2 className="text-3xl font-extrabold text-white leading-tight">
                            Everything you need to land the job.
                        </h2>
                        <p className="text-white/70 text-base mt-3 leading-relaxed">
                            Free forever. No credit card required.
                        </p>
                    </div>
                    <ul className="space-y-3">
                        {PERKS.map((perk, i) => (
                            <motion.li
                                key={perk}
                                initial={{ opacity: 0, x: -12 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + i * 0.08 }}
                                className="flex items-center gap-3 text-white/90 text-sm"
                            >
                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                                {perk}
                            </motion.li>
                        ))}
                    </ul>
                </div>

                <div className="relative z-10">
                    <p className="text-white/40 text-sm">© 2025 Trackr · Built to get you hired</p>
                </div>
            </motion.div>

            {/* Right — form */}
            <div className="flex-1 flex items-center justify-center px-6 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.1 }}
                    className="w-full max-w-sm"
                >
                    {/* Mobile logo */}
                    <Link href="/" className="flex lg:hidden items-center gap-2 mb-8">
                        <div className="w-8 h-8 rounded-xl bg-[var(--accent)] flex items-center justify-center">
                            <Target className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-lg font-bold text-[var(--foreground)]">trackr</span>
                    </Link>

                    <h1 className="text-2xl font-extrabold text-[var(--foreground)]">Create your account</h1>
                    <p className="text-sm text-[var(--foreground-muted)] mt-2">
                        Already have an account?{" "}
                        <Link href="/login" className="text-[var(--accent)] hover:underline font-medium">
                            Sign in
                        </Link>
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wide">
                                Full name
                            </label>
                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Alex Rivera"
                                autoComplete="name"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wide">
                                Email address
                            </label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                autoComplete="email"
                            />
                        </div>

                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wide">
                                Password
                            </label>
                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min. 8 characters"
                                    autoComplete="new-password"
                                    className="pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((v) => !v)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--foreground-subtle)] hover:text-[var(--foreground)] transition-colors"
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                            {password.length > 0 && (
                                <div className="flex gap-1 mt-1.5">
                                    {[...Array(4)].map((_, i) => (
                                        <div
                                            key={i}
                                            className="h-1 flex-1 rounded-full transition-colors duration-300"
                                            style={{
                                                backgroundColor:
                                                    password.length >= (i + 1) * 3
                                                        ? i < 1
                                                            ? "#EF4444"
                                                            : i < 2
                                                                ? "#F59E0B"
                                                                : i < 3
                                                                    ? "#3B82F6"
                                                                    : "#10B981"
                                                        : "var(--border)",
                                            }}
                                        />
                                    ))}
                                </div>
                            )}
                        </div>

                        {error && (
                            <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-xl"
                            >
                                {error}
                            </motion.p>
                        )}

                        <Button type="submit" className="w-full mt-2" size="lg" disabled={loading}>
                            {loading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <>
                                    Create account
                                    <ArrowRight className="w-4 h-4 ml-1.5" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-[var(--border)]">
                        <p className="text-center text-xs text-[var(--foreground-muted)]">
                            By creating an account, you agree to our{" "}
                            <a href="#" className="text-[var(--accent)] hover:underline">
                                Terms
                            </a>{" "}
                            and{" "}
                            <a href="#" className="text-[var(--accent)] hover:underline">
                                Privacy Policy
                            </a>
                            .
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
