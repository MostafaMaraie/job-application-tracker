"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
    Briefcase,
    MessageSquare,
    Award,
    XCircle,
    TrendingUp,
    ArrowUpRight,
    Clock,
    Sparkles,
    Target,
    Zap,
    CheckCircle2,
    Star,
    AlertCircle,
    Plus,
    Flame,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { Application } from "@/lib/types";
import { daysAgo, formatDate, getStatusConfig } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

// â”€â”€â”€ Animated counter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function AnimatedNumber({ value }: { value: number }) {
    const [display, setDisplay] = useState(0);
    useEffect(() => {
        if (value === 0) { setDisplay(0); return; }
        let current = 0;
        const increment = Math.max(1, Math.ceil(value / 40));
        const timer = setInterval(() => {
            current = Math.min(current + increment, value);
            setDisplay(current);
            if (current >= value) clearInterval(timer);
        }, 16);
        return () => clearInterval(timer);
    }, [value]);
    return <span>{display}</span>;
}

// â”€â”€â”€ Stat card â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
interface StatCardProps {
    title: string;
    value: number;
    suffix?: string;
    icon: React.ReactNode;
    gradient: string;
    textColor: string;
    trend?: string;
    trendUp?: boolean;
    delay?: number;
}

function StatCard({ title, value, suffix, icon, gradient, textColor, trend, trendUp, delay = 0 }: StatCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
        >
            <Card className="overflow-hidden group cursor-default">
                <CardContent className="p-5 relative">
                    <div
                        className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10 -translate-y-6 translate-x-6 transition-all duration-300 group-hover:opacity-20 group-hover:scale-110"
                        style={{ background: gradient }}
                    />
                    <div className="flex items-start justify-between mb-4">
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-sm"
                            style={{ background: gradient }}
                        >
                            <span style={{ color: "white" }}>{icon}</span>
                        </div>
                        {trend && (
                            <span className={`text-[10px] font-semibold px-2 py-1 rounded-full flex items-center gap-0.5 ${trendUp !== false ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400" : "bg-red-50 text-red-600"}`}>
                                <TrendingUp className="w-2.5 h-2.5" />
                                {trend}
                            </span>
                        )}
                    </div>
                    <div className="text-3xl font-bold text-[var(--foreground)] mb-1 tabular-nums leading-none">
                        <AnimatedNumber value={value} />
                        {suffix && <span className="text-lg font-medium text-[var(--foreground-muted)] ml-0.5">{suffix}</span>}
                    </div>
                    <div className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">{title}</div>
                </CardContent>
            </Card>
        </motion.div>
    );
}

// â”€â”€â”€ Recent applications â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function RecentApplicationRow({ app, delay }: { app: Application; delay: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay, duration: 0.35, ease: "easeOut" }}
        >
            <Link href="/applications">
                <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-[var(--surface-secondary)] transition-colors group cursor-pointer">
                    <div className="w-9 h-9 rounded-xl bg-[var(--surface-secondary)] flex items-center justify-center shrink-0 overflow-hidden border border-[var(--border)]">
                        {app.companyLogo ? (
                            <img
                                src={app.companyLogo}
                                alt={app.companyName}
                                className="w-7 h-7 object-contain"
                                onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                            />
                        ) : (
                            <span className="text-xs font-bold text-[var(--foreground-muted)]">{app.companyName[0]}</span>
                        )}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-[var(--foreground)] truncate">{app.companyName}</div>
                        <div className="text-xs text-[var(--foreground-muted)] truncate">{app.roleTitle}</div>
                    </div>
                    <div className="hidden sm:block shrink-0">
                        <StatusBadge status={app.status} />
                    </div>
                    <div className="text-xs text-[var(--foreground-subtle)] shrink-0 hidden md:block">{daysAgo(app.applicationDate)}</div>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[var(--foreground-subtle)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </div>
            </Link>
        </motion.div>
    );
}

// â”€â”€â”€ Activity timeline â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
const activityIconMap: Record<string, { icon: React.ElementType; color: string; bg: string }> = {
    created: { icon: Plus, color: "#7C3AED", bg: "#EDE9FE" },
    status_change: { icon: Zap, color: "#F59E0B", bg: "#FEF3C7" },
    interview_scheduled: { icon: MessageSquare, color: "#3B82F6", bg: "#DBEAFE" },
    note_added: { icon: Star, color: "#EC4899", bg: "#FCE7F3" },
    document_added: { icon: CheckCircle2, color: "#10B981", bg: "#D1FAE5" },
    offer: { icon: Award, color: "#10B981", bg: "#D1FAE5" },
    default: { icon: CheckCircle2, color: "#64748B", bg: "#F1F5F9" },
};

function ActivityItem({ text, time, type, delay }: { text: string; time: string; type?: string; delay: number }) {
    const config = activityIconMap[type ?? "default"] ?? activityIconMap.default;
    const Icon = config.icon;
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay }}
            className="flex gap-3 items-start"
        >
            <div
                className="mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                style={{ backgroundColor: config.bg, color: config.color }}
            >
                <Icon className="w-3 h-3" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm text-[var(--foreground)] leading-snug">{text}</p>
                <p className="text-xs text-[var(--foreground-subtle)] mt-0.5">{time}</p>
            </div>
        </motion.div>
    );
}

// â”€â”€â”€ Goal progress widget â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
function GoalProgress({ current, goal, label }: { current: number; goal: number; label: string }) {
    const pct = Math.min(100, Math.round((current / goal) * 100));
    return (
        <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
                <span className="font-medium text-[var(--foreground)]">{label}</span>
                <span className="text-[var(--foreground-muted)]">{current} / {goal}</span>
            </div>
            <div className="h-2 rounded-full bg-[var(--surface-secondary)] overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="h-full rounded-full"
                    style={{ background: "linear-gradient(90deg, var(--accent), #6366F1)" }}
                />
            </div>
            <p className="text-[10px] text-[var(--foreground-muted)] mt-1">{pct}% of weekly goal</p>
        </div>
    );
}

// â”€â”€â”€ Main Dashboard â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export default function DashboardPage() {
    const { state, stats } = useApp();
    const recent = state.applications
        .filter((a) => !a.archived)
        .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
        .slice(0, 6);

    const upcoming = state.applications
        .filter((a) => !a.archived && a.interviews.some((i) => !i.completed))
        .slice(0, 3);

    const allActivity = state.applications
        .flatMap((a) =>
            a.activityLog.map((l) => ({
                text: `${a.companyName} â€” ${l.description}`,
                time: daysAgo(l.timestamp),
                type: l.type,
            }))
        )
        .slice(0, 6);

    // Simple time-of-day greeting
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

    return (
        <div className="space-y-6">
            {/* Welcome banner */}
            <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl p-6"
                style={{ background: "linear-gradient(135deg, var(--accent) 0%, #4F46E5 100%)" }}
            >
                <div className="absolute inset-0 dot-pattern opacity-30" />
                <div className="relative z-10 flex items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-white">
                            {greeting}, {state.user.name.split(" ")[0]} ðŸ‘‹
                        </h2>
                        <p className="text-white/75 text-sm mt-1">
                            {upcoming.length > 0
                                ? `You have ${upcoming.length} upcoming interview${upcoming.length !== 1 ? "s" : ""}. Keep pushing!`
                                : "No interviews scheduled â€” keep applying!"}
                        </p>
                    </div>
                    <div className="hidden md:flex flex-col items-end gap-2 shrink-0">
                        <div className="flex items-center gap-2 bg-white/15 backdrop-blur-sm text-white px-3 py-1.5 rounded-xl text-sm font-semibold">
                            <Sparkles className="w-4 h-4" />
                            {stats.offerRate}% offer rate
                        </div>
                        {stats.total >= 5 && (
                            <div className="flex items-center gap-1.5 bg-white/10 text-white/80 px-2.5 py-1 rounded-lg text-xs">
                                <Flame className="w-3.5 h-3.5 text-orange-300" />
                                On a roll â€” {stats.total} applications
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>

            {/* Stat cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                <StatCard
                    title="Total Applied"
                    value={stats.total}
                    icon={<Briefcase className="w-5 h-5" />}
                    gradient="linear-gradient(135deg, #7C3AED, #6366F1)"
                    textColor="#7C3AED"
                    delay={0}
                />
                <StatCard
                    title="Interviews"
                    value={stats.interviews}
                    icon={<MessageSquare className="w-5 h-5" />}
                    gradient="linear-gradient(135deg, #F59E0B, #FBBF24)"
                    textColor="#F59E0B"
                    trend="+2 this week"
                    trendUp={true}
                    delay={0.05}
                />
                <StatCard
                    title="Offers"
                    value={stats.offers}
                    icon={<Award className="w-5 h-5" />}
                    gradient="linear-gradient(135deg, #10B981, #34D399)"
                    textColor="#10B981"
                    delay={0.1}
                />
                <StatCard
                    title="Rejected"
                    value={stats.rejected}
                    icon={<XCircle className="w-5 h-5" />}
                    gradient="linear-gradient(135deg, #EF4444, #F87171)"
                    textColor="#EF4444"
                    delay={0.15}
                />
                <StatCard
                    title="Response Rate"
                    value={stats.responseRate}
                    suffix="%"
                    icon={<TrendingUp className="w-5 h-5" />}
                    gradient="linear-gradient(135deg, #3B82F6, #60A5FA)"
                    textColor="#3B82F6"
                    delay={0.2}
                />
            </div>

            {/* Main content grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent applications */}
                <div className="lg:col-span-2">
                    <Card>
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <CardTitle>Recent Applications</CardTitle>
                                <Link
                                    href="/applications"
                                    className="text-xs text-[var(--accent)] hover:underline font-medium flex items-center gap-1 transition-colors"
                                >
                                    View all <ArrowUpRight className="w-3 h-3" />
                                </Link>
                            </div>
                        </CardHeader>
                        <CardContent className="pt-2">
                            <div className="space-y-1">
                                {recent.map((app, i) => (
                                    <RecentApplicationRow key={app.id} app={app} delay={i * 0.05} />
                                ))}
                                {recent.length === 0 && (
                                    <div className="text-center py-12">
                                        <div className="w-14 h-14 rounded-2xl bg-[var(--accent-light)] flex items-center justify-center mx-auto mb-3">
                                            <Briefcase className="w-7 h-7 text-[var(--accent)]" />
                                        </div>
                                        <p className="text-sm font-medium text-[var(--foreground)]">No applications yet</p>
                                        <p className="text-xs text-[var(--foreground-muted)] mt-1">Add your first application to get started</p>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right column */}
                <div className="space-y-5">
                    {/* Weekly goal progress */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2">
                                <Target className="w-4 h-4 text-[var(--accent)]" />
                                Weekly Goal
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-2 space-y-4">
                            <GoalProgress current={stats.total} goal={15} label="Applications this week" />
                            <GoalProgress current={stats.interviews} goal={3} label="Interviews this week" />
                        </CardContent>
                    </Card>

                    {/* Upcoming interviews */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-[var(--accent)]" />
                                Upcoming
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-2">
                            {upcoming.length > 0 ? (
                                <div className="space-y-3">
                                    {upcoming.map((app, i) => {
                                        const nextInterview = app.interviews.find((iv) => !iv.completed);
                                        return (
                                            <motion.div
                                                key={app.id}
                                                initial={{ opacity: 0, scale: 0.96 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                transition={{ delay: i * 0.06 }}
                                                className="p-3 rounded-xl bg-[var(--surface-secondary)] border border-[var(--border)] hover:border-[var(--accent)] transition-colors"
                                            >
                                                <div className="text-sm font-semibold text-[var(--foreground)]">{app.companyName}</div>
                                                <div className="text-xs text-[var(--foreground-muted)] mt-0.5">{nextInterview?.round}</div>
                                                {nextInterview?.date && (
                                                    <div className="flex items-center gap-1 text-xs text-[var(--accent)] mt-1.5 font-medium">
                                                        <Clock className="w-3 h-3" />
                                                        {formatDate(nextInterview.date)}
                                                    </div>
                                                )}
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-6">
                                    <AlertCircle className="w-6 h-6 text-[var(--foreground-subtle)] mx-auto mb-2" />
                                    <p className="text-xs text-[var(--foreground-subtle)]">No upcoming interviews</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Activity */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle>Recent Activity</CardTitle>
                        </CardHeader>
                        <CardContent className="pt-2">
                            <div className="space-y-3">
                                {allActivity.map((item, i) => (
                                    <ActivityItem key={i} text={item.text} time={item.time} type={item.type} delay={i * 0.04} />
                                ))}
                                {allActivity.length === 0 && (
                                    <p className="text-xs text-[var(--foreground-subtle)] text-center py-4">No activity yet</p>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}


// â”€â”€â”€ Animated counter â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
