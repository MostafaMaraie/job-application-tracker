"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowLeft, ArrowRight, Loader2, MailCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }
        setLoading(true);
        await new Promise((r) => setTimeout(r, 1000));
        setLoading(false);
        setSent(true);
    }

    return (
        <div
            className="min-h-screen flex flex-col items-center justify-center px-6 py-12 relative"
            style={{ background: "var(--background)" }}
        >
            {/* subtle dot-pattern background */}
            <div
                className="pointer-events-none absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: "radial-gradient(circle, var(--foreground) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                }}
            />
            <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative w-full max-w-sm"
            >
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 mb-10">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--accent)] to-purple-400 flex items-center justify-center shadow-sm">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-bold text-[var(--foreground)]">trackr</span>
                </Link>

                <AnimatePresence mode="wait">
                    {!sent ? (
                        <motion.div
                            key="form"
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -16 }}
                            transition={{ duration: 0.3 }}
                        >
                            <h1 className="text-2xl font-extrabold text-[var(--foreground)]">
                                Reset your password
                            </h1>
                            <p className="text-sm text-[var(--foreground-muted)] mt-2">
                                Enter the email address you signed up with and we&apos;ll send you a
                                reset link.
                            </p>

                            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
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

                                {error && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 px-3 py-2 rounded-xl"
                                    >
                                        {error}
                                    </motion.p>
                                )}

                                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                                    {loading ? (
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                        <>
                                            Send reset link
                                            <ArrowRight className="w-4 h-4 ml-1.5" />
                                        </>
                                    )}
                                </Button>
                            </form>

                            <div className="mt-6 text-center">
                                <Link
                                    href="/login"
                                    className="inline-flex items-center gap-1.5 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                                >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                    Back to sign in
                                </Link>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, ease: "backOut" }}
                            className="text-center"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: 0.1, type: "spring", stiffness: 300, damping: 18 }}
                                className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5"
                                style={{ background: "linear-gradient(135deg, var(--accent-light), #EDE9FE)" }}
                            >
                                <MailCheck className="w-8 h-8 text-[var(--accent)]" />
                            </motion.div>

                            <h2 className="text-2xl font-extrabold text-[var(--foreground)]">
                                Check your inbox
                            </h2>
                            <p className="mt-3 text-sm text-[var(--foreground-muted)] leading-relaxed">
                                We sent a password reset link to{" "}
                                <span className="font-semibold text-[var(--foreground)]">{email}</span>.
                                It expires in 30 minutes.
                            </p>

                            <div className="mt-8 space-y-3">
                                <Button
                                    onClick={() => { setSent(false); setEmail(""); }}
                                    variant="outline"
                                    className="w-full"
                                    size="lg"
                                >
                                    Try a different email
                                </Button>
                                <Link href="/login" className="block">
                                    <Button className="w-full" size="lg">
                                        Back to sign in
                                    </Button>
                                </Link>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                <p className="mt-10 text-center text-[11px] text-[var(--foreground-subtle)]">
                    &copy; {new Date().getFullYear()} Trackr. All rights reserved.
                </p>            </motion.div>
        </div>
    );
}
