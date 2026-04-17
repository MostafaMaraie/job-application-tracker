"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    AreaChart,
    Area,
    BarChart,
    Bar,
    PieChart,
    Pie,
    Cell,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";
import { useApp } from "@/lib/store";
import { APPLICATION_STATUSES } from "@/lib/types";
import { monthlyApplicationData, sourceData, locationData } from "@/lib/data/mock-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { TrendingUp, Target, Award, Activity, BarChart3, Sparkles } from "lucide-react";

// ─── Chart tooltip style ──────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { color: string; name: string; value: number }[]; label?: string }) => {
    if (!active || !payload) return null;
    return (
        <div className="bg-[var(--surface)] border border-[var(--border)] rounded-xl p-3 shadow-[var(--shadow-lg)]">
            {label && <p className="text-xs font-semibold text-[var(--foreground)] mb-1">{label}</p>}
            {payload.map((p, i) => (
                <div key={i} className="flex items-center gap-2 text-xs">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-[var(--foreground-muted)]">{p.name}:</span>
                    <span className="font-semibold text-[var(--foreground)]">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

interface ChartCardProps {
    title: string;
    description?: string;
    children: React.ReactNode;
    delay?: number;
}

function ChartCard({ title, description, children, delay = 0 }: ChartCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4, ease: "easeOut" }}
        >
            <Card className="hover:shadow-[var(--shadow-md)] transition-shadow duration-200">
                <CardHeader className="pb-3">
                    <CardTitle className="text-base">{title}</CardTitle>
                    {description && <CardDescription className="text-xs mt-0.5">{description}</CardDescription>}
                </CardHeader>
                <CardContent>{children}</CardContent>
            </Card>
        </motion.div>
    );
}

// ─── Rate Card ────────────────────────────────────────────────────────────────
function RateCard({ label, value, icon, color, delay }: {
    label: string; value: number; icon: React.ReactNode; color: string; delay: number;
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.4, ease: "easeOut" }}
        >
            <Card className="hover:shadow-[var(--shadow-md)] hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
                <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-4">
                        <div
                            className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm"
                            style={{ background: `linear-gradient(135deg, ${color}25, ${color}10)`, color, border: `1px solid ${color}20` }}
                        >
                            {icon}
                        </div>
                        <span className="text-2xl font-extrabold tabular-nums" style={{ color }}>{value}%</span>
                    </div>
                    <div className="text-sm font-medium text-[var(--foreground)] mb-2.5">{label}</div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: `${color}15` }}>
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${value}%` }}
                            transition={{ delay: delay + 0.3, duration: 0.9, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ background: `linear-gradient(90deg, ${color}cc, ${color})` }}
                        />
                    </div>
                    <p className="text-[10px] text-[var(--foreground-subtle)] mt-1.5 text-right">{value}% of applications</p>
                </CardContent>
            </Card>
        </motion.div>
    );
}

// ─── Analytics page ───────────────────────────────────────────────────────────
export default function AnalyticsPage() {
    const { state, stats } = useApp();

    // Status distribution data for pie chart
    const statusCounts = APPLICATION_STATUSES.map((s) => ({
        name: s.label,
        value: state.applications.filter((a) => a.status === s.value && !a.archived).length,
        color: s.color,
    })).filter((s) => s.value > 0);

    return (
        <div className="space-y-6">
            {/* Gradient banner header */}
            <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl p-6"
                style={{ background: "linear-gradient(135deg, #4C1D95 0%, #3730A3 60%, #1E1B4B 100%)" }}
            >
                <div className="absolute inset-0 dot-pattern opacity-20" />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-10">
                    <BarChart3 className="w-20 h-20 text-white" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-violet-300" />
                        <span className="text-xs font-semibold text-violet-300 uppercase tracking-wider">Performance</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white ">Analytics</h2>
                    <p className="text-white/60 text-sm mt-1">
                        {stats.total} applications tracked · {stats.responseRate}% response rate
                    </p>
                </div>
            </motion.div>

            {/* Rate cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <RateCard label="Response Rate" value={stats.responseRate} icon={<Activity className="w-4 h-4" />} color="#7C3AED" delay={0} />
                <RateCard label="Interview Rate" value={stats.interviewRate} icon={<Target className="w-4 h-4" />} color="#F59E0B" delay={0.05} />
                <RateCard label="Offer Rate" value={stats.offerRate} icon={<Award className="w-4 h-4" />} color="#10B981" delay={0.1} />
            </div>

            {/* Monthly chart */}
            <ChartCard
                title="Applications Over Time"
                description="Monthly breakdown of applications, interviews, and offers"
                delay={0.15}
            >
                <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={monthlyApplicationData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="appliedGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.15} />
                                <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="interviewsGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.15} />
                                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="offersGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} />
                                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" tick={{ fontSize: 12, fill: "var(--foreground-muted)" }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fontSize: 12, fill: "var(--foreground-muted)" }} axisLine={false} tickLine={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "12px", paddingTop: "12px" }} />
                        <Area type="monotone" dataKey="applied" stroke="#7C3AED" strokeWidth={2} fill="url(#appliedGrad)" name="Applied" />
                        <Area type="monotone" dataKey="interviews" stroke="#F59E0B" strokeWidth={2} fill="url(#interviewsGrad)" name="Interviews" />
                        <Area type="monotone" dataKey="offers" stroke="#10B981" strokeWidth={2} fill="url(#offersGrad)" name="Offers" />
                    </AreaChart>
                </ResponsiveContainer>
            </ChartCard>

            {/* Bottom row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Status distribution */}
                <ChartCard title="Status Distribution" description="Applications by current status" delay={0.2}>
                    <div className="flex items-center gap-6">
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={statusCounts}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={55}
                                    outerRadius={85}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {statusCounts.map((entry, i) => (
                                        <Cell key={i} fill={entry.color} stroke="transparent" />
                                    ))}
                                </Pie>
                                <Tooltip content={<CustomTooltip />} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="space-y-2 shrink-0">
                            {statusCounts.slice(0, 6).map((s) => (
                                <div key={s.name} className="flex items-center gap-2 text-xs">
                                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: s.color }} />
                                    <span className="text-[var(--foreground-muted)] truncate max-w-[90px]">{s.name}</span>
                                    <span className="font-semibold text-[var(--foreground)] ml-auto">{s.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </ChartCard>

                {/* Application sources */}
                <ChartCard title="Application Sources" description="Where you're finding opportunities" delay={0.25}>
                    <ResponsiveContainer width="100%" height={200}>
                        <BarChart data={sourceData} layout="vertical" margin={{ left: 10, right: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" horizontal={false} />
                            <XAxis type="number" tick={{ fontSize: 11, fill: "var(--foreground-muted)" }} axisLine={false} tickLine={false} />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "var(--foreground-muted)" }} axisLine={false} tickLine={false} width={90} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="value" name="Applications" radius={[0, 6, 6, 0]}>
                                {sourceData.map((entry, i) => (
                                    <Cell key={i} fill={entry.color} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Top locations */}
                <ChartCard title="Top Locations" description="Geographic distribution of applications" delay={0.3}>
                    <div className="space-y-3">
                        {locationData.map((loc, i) => {
                            const max = Math.max(...locationData.map((l) => l.count));
                            const pct = Math.round((loc.count / max) * 100);
                            return (
                                <div key={loc.location} className="flex items-center gap-3">
                                    <div className="text-xs text-[var(--foreground-muted)] w-32 shrink-0">{loc.location}</div>
                                    <div className="flex-1 h-2 bg-[var(--surface-secondary)] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${pct}%` }}
                                            transition={{ delay: 0.3 + i * 0.05, duration: 0.6, ease: "easeOut" }}
                                            className="h-full rounded-full bg-[var(--accent)]"
                                            style={{ opacity: 0.4 + (pct / 100) * 0.6 }}
                                        />
                                    </div>
                                    <span className="text-xs font-semibold text-[var(--foreground)] w-6 text-right">{loc.count}</span>
                                </div>
                            );
                        })}
                    </div>
                </ChartCard>

                {/* Summary stats */}
                <ChartCard title="Summary" description="Key metrics for your job search" delay={0.35}>
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Total Applications", value: stats.total, color: "#7C3AED" },
                            { label: "Active Interviews", value: stats.interviews, color: "#F59E0B" },
                            { label: "Offers Received", value: stats.offers, color: "#10B981" },
                            { label: "Rejections", value: stats.rejected, color: "#EF4444" },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="p-4 rounded-2xl border border-[var(--border)] overflow-hidden relative"
                                style={{ background: `${item.color}08` }}
                            >
                                <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl" style={{ background: item.color }} />
                                <div className="text-2xl font-extrabold tabular-nums mb-0.5" style={{ color: item.color }}>
                                    {item.value}
                                </div>
                                <div className="text-xs text-[var(--foreground-muted)] font-medium">{item.label}</div>
                            </div>
                        ))}
                    </div>
                </ChartCard>
            </div>
        </div>
    );
}
