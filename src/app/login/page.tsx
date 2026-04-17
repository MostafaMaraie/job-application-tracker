"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Target, Eye, EyeOff, ArrowRight, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");
        if (!email || !password) {
            setError("Please fill in all fields.");
            return;
        }
        setLoading(true);
        // Mock auth — redirect to dashboard
        await new Promise((r) => setTimeout(r, 1000));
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
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 30% 20%, white 1px, transparent 1px), radial-gradient(circle at 70% 80%, white 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center backdrop-blur-sm">
                            <Target className="w-5 h-5 text-white" />
                        </div>
                        <span className="text-xl font-bold text-white">trackr</span>
                    </Link>
                </div>
                <div className="relative z-10 space-y-4">
                    <h2 className="text-3xl font-extrabold text-white leading-tight">
                        Your job search,<br />beautifully organized.
                    </h2>
                    <p className="text-white/70 text-base leading-relaxed max-w-xs">
                        Track every application, interview, and offer in one place — and land the job you deserve.
                    </p>
                    <div className="flex gap-3 pt-2">
                        {[
                            { value: "10k+", label: "Users" },
                            { value: "250k+", label: "Applications" },
                            { value: "68%", label: "Response rate" },
                        ].map((s) => (
                            <div key={s.label} className="bg-white/10 backdrop-blur-sm rounded-2xl px-4 py-3 text-center">
                                <p className="text-white font-bold text-lg">{s.value}</p>
                                <p className="text-white/60 text-xs">{s.label}</p>
                            </div>
                        ))}
                    </div>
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

                    <h1 className="text-2xl font-extrabold text-[var(--foreground)]">Welcome back</h1>
                    <p className="text-sm text-[var(--foreground-muted)] mt-2">
                        Don&apos;t have an account?{" "}
                        <Link href="/signup" className="text-[var(--accent)] hover:underline font-medium">
                            Sign up free
                        </Link>
                    </p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wide">
                                Email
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
                            <div className="flex items-center justify-between">
                                <label className="text-xs font-semibold text-[var(--foreground-muted)] uppercase tracking-wide">
                                    Password
                                </label>
                                <Link href="/forgot-password" className="text-xs text-[var(--accent)] hover:underline">
                                    Forgot password?
                                </Link>
                            </div>
                            <div className="relative">
                                <Input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    autoComplete="current-password"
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

                        <Button
                            type="submit"
                            className="w-full mt-2"
                            size="lg"
                            disabled={loading}
                        >
                            {loading ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <>
                                    Sign in
                                    <ArrowRight className="w-4 h-4 ml-1.5" />
                                </>
                            )}
                        </Button>
                    </form>

                    <div className="mt-6 pt-6 border-t border-[var(--border)]">
                        <p className="text-center text-xs text-[var(--foreground-muted)]">
                            By signing in, you agree to our{" "}
                            <a href="#" className="text-[var(--accent)] hover:underline">Terms</a>
                            {" "}and{" "}
                            <a href="#" className="text-[var(--accent)] hover:underline">Privacy Policy</a>.
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
