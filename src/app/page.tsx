"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
    BarChart3,
    Calendar,
    CheckCircle,
    ChevronRight,
    Kanban,
    Search,
    Shield,
    Sparkles,
    Star,
    Target,
    TrendingUp,
    Users,
    Zap,
} from "lucide-react";

// ---- Animation helper -------------------------------------------------------
function FadeIn({
    children,
    delay = 0,
    className = "",
    direction = "up",
}: {
    children: React.ReactNode;
    delay?: number;
    className?: string;
    direction?: "up" | "left" | "none";
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-80px" });
    const initial =
        direction === "up"
            ? { opacity: 0, y: 24 }
            : direction === "left"
                ? { opacity: 0, x: 24 }
                : { opacity: 0 };
    return (
        <motion.div
            ref={ref}
            initial={initial}
            animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
            transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// ---- Mock dashboard preview -------------------------------------------------
function DashboardPreview() {
    const cards = [
        { label: "Applications", value: "47", delta: "+12%", color: "#7C3AED" },
        { label: "Interviews", value: "8", delta: "+3", color: "#3B82F6" },
        { label: "Offers", value: "2", delta: "Active", color: "#10B981" },
        { label: "Response", value: "68%", delta: "+5%", color: "#F59E0B" },
    ];
    const rows = [
        { co: "Stripe", role: "Software Engineer", status: "Interview", dot: "#7C3AED", bg: "#EDE9FE" },
        { co: "Google", role: "Staff SWE", status: "Offer", dot: "#10B981", bg: "#D1FAE5" },
        { co: "Notion", role: "Frontend Dev", status: "Applied", dot: "#3B82F6", bg: "#DBEAFE" },
        { co: "Vercel", role: "DX Engineer", status: "Wishlist", dot: "#94A3B8", bg: "#F1F5F9" },
    ];
    const bars = [60, 85, 40, 70, 55];

    return (
        <div
            className="relative w-full max-w-2xl mx-auto rounded-3xl border border-white/20 overflow-hidden"
            style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(24px)" }}
        >
            {/* toolbar */}
            <div className="flex items-center gap-1.5 px-5 py-3.5 border-b border-white/10">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-3 text-white/40 text-xs font-mono">trackr.app/dashboard</span>
            </div>
            <div className="p-5 space-y-4">
                {/* stat cards */}
                <div className="grid grid-cols-4 gap-3">
                    {cards.map((c, i) => (
                        <motion.div
                            key={c.label}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.07 }}
                            className="rounded-2xl p-3"
                            style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}
                        >
                            <p className="text-white/50 text-[9px] font-medium uppercase tracking-wider">{c.label}</p>
                            <p className="text-white text-lg font-bold mt-1">{c.value}</p>
                            <p className="text-[9px] mt-0.5" style={{ color: c.color }}>{c.delta}</p>
                        </motion.div>
                    ))}
                </div>
                {/* bar chart */}
                <div
                    className="rounded-2xl p-4"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
                >
                    <p className="text-white/40 text-[9px] font-semibold uppercase tracking-wider mb-3">
                        Applications this month
                    </p>
                    <div className="flex items-end gap-2 h-16">
                        {bars.map((h, i) => (
                            <motion.div
                                key={i}
                                className="flex-1 flex items-end"
                                initial={{ scaleY: 0 }}
                                animate={{ scaleY: 1 }}
                                transition={{ delay: 0.5 + i * 0.08, ease: "easeOut" }}
                                style={{ transformOrigin: "bottom" }}
                            >
                                <div
                                    className="w-full rounded-t-md"
                                    style={{
                                        height: `${h}%`,
                                        background: "linear-gradient(to top, #7C3AED, #A78BFA)",
                                        opacity: 0.7 + i * 0.06,
                                    }}
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
                {/* rows */}
                <div className="space-y-2">
                    {rows.map((row, i) => (
                        <motion.div
                            key={row.co}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.8 + i * 0.06 }}
                            className="flex items-center justify-between px-3 py-2.5 rounded-xl"
                            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.06)" }}
                        >
                            <div className="flex items-center gap-2.5">
                                <div
                                    className="w-7 h-7 rounded-lg flex items-center justify-center text-[10px] font-bold text-white"
                                    style={{ backgroundColor: row.dot + "33" }}
                                >
                                    {row.co[0]}
                                </div>
                                <div>
                                    <p className="text-white text-[11px] font-semibold leading-none">{row.co}</p>
                                    <p className="text-white/40 text-[9px] mt-0.5">{row.role}</p>
                                </div>
                            </div>
                            <span
                                className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
                                style={{ color: row.dot, backgroundColor: row.bg + "33" }}
                            >
                                {row.status}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

// ---- Feature card -----------------------------------------------------------
function FeatureCard({
    icon: Icon,
    title,
    desc,
    color,
}: {
    icon: React.ElementType;
    title: string;
    desc: string;
    color: string;
}) {
    return (
        <motion.div
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="p-6 rounded-3xl border"
            style={{ background: "var(--surface)", borderColor: "var(--border)" }}
        >
            <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: color + "15" }}
            >
                <Icon className="w-5 h-5" style={{ color }} />
            </div>
            <h3 className="text-base font-semibold text-[var(--foreground)] mb-1.5">{title}</h3>
            <p className="text-sm text-[var(--foreground-muted)] leading-relaxed">{desc}</p>
        </motion.div>
    );
}

// ---- Stat pill --------------------------------------------------------------
function StatPill({ value, label }: { value: string; label: string }) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, ease: "backOut" }}
            className="text-center"
        >
            <p className="text-4xl font-extrabold gradient-text">{value}</p>
            <p className="text-sm text-[var(--foreground-muted)] mt-1">{label}</p>
        </motion.div>
    );
}

// ---- Navbar -----------------------------------------------------------------
function Navbar() {
    return (
        <header
            className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 md:px-12 py-4"
            style={{
                backdropFilter: "blur(16px)",
                borderBottom: "1px solid var(--border)",
                backgroundColor: "color-mix(in sRGB, var(--background) 80%, transparent)",
            }}
        >
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-[var(--accent)] flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold text-[var(--foreground)]">trackr</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
                {["Features", "How it works"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                        className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                    >
                        {item}
                    </a>
                ))}
            </nav>
            <div className="flex items-center gap-3">
                <Link
                    href="/login"
                    className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
                >
                    Sign in
                </Link>
                <Link
                    href="/dashboard"
                    className="px-4 py-2 rounded-xl bg-[var(--accent)] text-white text-sm font-semibold hover:bg-[var(--accent-hover)] transition-colors flex items-center gap-1.5"
                >
                    Get started
                    <ChevronRight className="w-3.5 h-3.5" />
                </Link>
            </div>
        </header>
    );
}

// ---- Main page --------------------------------------------------------------
export default function LandingPage() {
    const features = [
        {
            icon: Kanban,
            title: "Kanban and Table Views",
            desc: "Visualize your pipeline with a Kanban board or sortable table. Switch between them in one click.",
            color: "#7C3AED",
        },
        {
            icon: BarChart3,
            title: "Deep Analytics",
            desc: "Track response rates, interview conversion, and application velocity with beautiful real-time charts.",
            color: "#3B82F6",
        },
        {
            icon: Calendar,
            title: "Smart Calendar",
            desc: "Never miss an interview or deadline. All events surface in an interactive calendar with reminders.",
            color: "#F59E0B",
        },
        {
            icon: Search,
            title: "Instant Search and Filters",
            desc: "Find any application in milliseconds. Filter by status, priority, location, or any custom criteria.",
            color: "#10B981",
        },
        {
            icon: TrendingUp,
            title: "Progress Tracking",
            desc: "Set weekly application goals, monitor streaks, and see how your efforts translate into opportunities.",
            color: "#EC4899",
        },
        {
            icon: Shield,
            title: "Private and Secure",
            desc: "Your data stays yours. Built with security-first principles. No sharing, no selling, no surprises.",
            color: "#64748B",
        },
    ];

    return (
        <div style={{ background: "var(--background)", color: "var(--foreground)" }}>
            <Navbar />

            {/* Hero */}
            <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div
                        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[900px] h-[600px] rounded-full opacity-20 blur-3xl"
                        style={{ background: "radial-gradient(ellipse, #7C3AED 0%, transparent 70%)" }}
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    aria-hidden="true"
                    className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8 select-none"
                    style={{
                        background: "rgba(124, 58, 237, 0.07)",
                        border: "1px solid rgba(124, 58, 237, 0.18)",
                        color: "var(--accent)",
                        fontSize: "0.7rem",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                    }}
                >
                    <Sparkles className="w-3 h-3 opacity-80" />
                    Your job search command center
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.08 }}
                    className="text-5xl md:text-7xl font-extrabold leading-tight tracking-tight max-w-4xl"
                >
                    Land your dream job{" "}
                    <span className="gradient-text">faster</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.16 }}
                    className="mt-6 text-xl text-[var(--foreground-muted)] max-w-xl leading-relaxed"
                >
                    Trackr keeps every application, interview, and deadline beautifully organized so you can
                    focus on what matters.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24 }}
                    className="mt-10 flex flex-col sm:flex-row items-center gap-3"
                >
                    <Link
                        href="/signup"
                        className="px-7 py-3.5 rounded-2xl bg-[var(--accent)] text-white font-semibold text-base hover:bg-[var(--accent-hover)] transition-all shadow-lg flex items-center gap-2"
                    >
                        Start for free
                        <ChevronRight className="w-4 h-4" />
                    </Link>
                    <Link
                        href="/dashboard"
                        className="px-7 py-3.5 rounded-2xl border font-semibold text-base transition-colors hover:bg-[var(--surface-secondary)]"
                        style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
                    >
                        View demo
                    </Link>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.35 }}
                    className="mt-4 text-xs text-[var(--foreground-subtle)]"
                >
                    No credit card required. Free forever plan.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mt-20 w-full max-w-3xl mx-auto"
                    style={{
                        background: "linear-gradient(to bottom right, #7C3AED, #4F46E5)",
                        borderRadius: "2rem",
                        padding: "2px",
                    }}
                >
                    <div
                        className="rounded-[calc(2rem-2px)] overflow-hidden"
                        style={{ background: "linear-gradient(135deg, #1A0533 0%, #0F172A 100%)" }}
                    >
                        <DashboardPreview />
                    </div>
                </motion.div>
            </section>

            {/* Stats */}
            <section
                className="py-20 px-6 border-y"
                style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
                <div className="max-w-3xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-10">
                    <StatPill value="10k+" label="Job seekers" />
                    <StatPill value="250k+" label="Applications tracked" />
                    <StatPill value="68%" label="Avg. response rate" />
                    <StatPill value="3x" label="Faster hiring" />
                </div>
            </section>

            {/* Features */}
            <section id="features" className="py-24 px-6 max-w-6xl mx-auto">
                <FadeIn className="text-center mb-16">
                    <p className="text-sm font-semibold text-[var(--accent)] mb-3 uppercase tracking-widest">
                        Everything you need
                    </p>
                    <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                        Built for serious job seekers
                    </h2>
                    <p className="mt-4 text-lg text-[var(--foreground-muted)] max-w-xl mx-auto">
                        Stop using spreadsheets. Trackr gives you a purpose-built workspace to manage, analyze,
                        and win your job search.
                    </p>
                </FadeIn>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {features.map((f, i) => (
                        <FadeIn key={f.title} delay={i * 0.07}>
                            <FeatureCard {...f} />
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section
                id="how-it-works"
                className="py-24 px-6"
                style={{ background: "var(--surface)" }}
            >
                <div className="max-w-4xl mx-auto">
                    <FadeIn className="text-center mb-16">
                        <p className="text-sm font-semibold text-[var(--accent)] mb-3 uppercase tracking-widest">
                            Simple workflow
                        </p>
                        <h2 className="text-4xl font-extrabold tracking-tight">Up and running in minutes</h2>
                    </FadeIn>
                    <div className="space-y-12">
                        {[
                            {
                                step: "01",
                                title: "Add your applications",
                                desc: "Log each application in under 10 seconds. Import from a spreadsheet or start fresh.",
                                icon: Zap,
                            },
                            {
                                step: "02",
                                title: "Track every interaction",
                                desc: "Log emails, calls, and interviews. The timeline keeps a complete history so nothing slips.",
                                icon: Target,
                            },
                            {
                                step: "03",
                                title: "Analyze and optimize",
                                desc: "See which sources work best, where you get stuck, and what your top applications look like.",
                                icon: TrendingUp,
                            },
                        ].map((item, i) => (
                            <FadeIn key={item.step} delay={i * 0.1} direction="left">
                                <div className="flex items-start gap-6">
                                    <div className="shrink-0 flex flex-col items-center gap-2">
                                        <div className="w-12 h-12 rounded-2xl bg-[var(--accent)] flex items-center justify-center text-white font-bold text-lg shadow-lg">
                                            {item.step}
                                        </div>
                                        {i < 2 && (
                                            <div className="w-0.5 h-10 bg-gradient-to-b from-[var(--accent)] to-transparent" />
                                        )}
                                    </div>
                                    <div className="pt-2">
                                        <h3 className="text-xl font-bold text-[var(--foreground)]">{item.title}</h3>
                                        <p className="text-[var(--foreground-muted)] mt-2">{item.desc}</p>
                                    </div>
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-24 px-6 max-w-5xl mx-auto">
                <FadeIn className="text-center mb-16">
                    <h2 className="text-4xl font-extrabold tracking-tight">Loved by job seekers</h2>
                </FadeIn>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                        {
                            quote:
                                "I went from ghosted 90% of the time to landing 3 offers in a month. Trackr changed how I approach my search.",
                            author: "Ana M.",
                            role: "Product Manager",
                        },
                        {
                            quote:
                                "The analytics section alone is worth it. Seeing my response rate improve week over week kept me motivated.",
                            author: "James K.",
                            role: "Software Engineer",
                        },
                        {
                            quote:
                                "I used to lose track of where I was in every process. Now everything is visible at a glance.",
                            author: "Priya S.",
                            role: "UX Designer",
                        },
                    ].map((t, i) => (
                        <FadeIn key={t.author} delay={i * 0.08}>
                            <div
                                className="p-6 rounded-3xl border"
                                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                            >
                                <p className="text-[var(--foreground-muted)] text-sm leading-relaxed italic">
                                    &ldquo;{t.quote}&rdquo;
                                </p>
                                <div className="mt-4 flex items-center gap-3">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[var(--accent)] to-purple-400 flex items-center justify-center text-white text-xs font-bold">
                                        {t.author[0]}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-[var(--foreground)]">{t.author}</p>
                                        <p className="text-xs text-[var(--foreground-muted)]">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 px-6">
                <FadeIn>
                    <div
                        className="max-w-2xl mx-auto text-center p-12 rounded-3xl relative overflow-hidden"
                        style={{ background: "linear-gradient(135deg, var(--accent) 0%, #4F46E5 100%)" }}
                    >
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                                Ready to take control of your job search?
                            </h2>
                            <p className="mt-4 text-white/80 text-lg">
                                Join thousands of job seekers landing more interviews with less stress.
                            </p>
                            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                                <Link
                                    href="/signup"
                                    className="px-8 py-4 rounded-2xl bg-white text-[var(--accent)] font-bold text-base hover:bg-white/90 transition-colors flex items-center gap-2 shadow-xl"
                                >
                                    Get started free
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                                <Link
                                    href="/dashboard"
                                    className="px-8 py-4 rounded-2xl border border-white/30 text-white font-semibold text-base hover:bg-white/10 transition-colors"
                                >
                                    Explore the demo
                                </Link>
                            </div>
                            <div className="mt-5 flex flex-wrap items-center justify-center gap-5">
                                {["No credit card", "Free forever plan", "Cancel anytime"].map((t) => (
                                    <div key={t} className="flex items-center gap-1.5 text-white/70 text-sm">
                                        <CheckCircle className="w-3.5 h-3.5" />
                                        {t}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </FadeIn>
            </section>

            {/* Footer */}
            <footer className="border-t px-6 py-10" style={{ borderColor: "var(--border)" }}>
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-lg bg-[var(--accent)] flex items-center justify-center">
                            <Target className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="text-sm font-bold text-[var(--foreground)]">trackr</span>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-[var(--foreground-muted)]">
                        {["Privacy", "Terms", "Contact"].map((item) => (
                            <a
                                key={item}
                                href="#"
                                className="hover:text-[var(--foreground)] transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                    <p className="text-sm text-[var(--foreground-subtle)]">
                        2025 Trackr. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}