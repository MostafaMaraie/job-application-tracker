"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    Calendar,
    Clock,
    AlertCircle,
    CheckCircle,
    Bell,
    ChevronLeft,
    ChevronRight,
    Sparkles,
} from "lucide-react";
import { mockCalendarEvents } from "@/lib/data/mock-data";
import { CalendarEvent } from "@/lib/types";
import { daysFromNow, formatDate, cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    format,
    startOfMonth,
    endOfMonth,
    eachDayOfInterval,
    isSameDay,
    isSameMonth,
    addMonths,
    subMonths,
    startOfWeek,
    endOfWeek,
    isToday as dfIsToday,
} from "date-fns";

const eventTypeConfig: Record<
    CalendarEvent["type"],
    { label: string; color: string; bg: string; dot: string; icon: React.ElementType }
> = {
    interview: { label: "Interview", color: "#7C3AED", bg: "#EDE9FE", dot: "#7C3AED", icon: Clock },
    followup: { label: "Follow-up", color: "#3B82F6", bg: "#DBEAFE", dot: "#3B82F6", icon: Bell },
    deadline: {
        label: "Deadline",
        color: "#F59E0B",
        bg: "#FEF3C7",
        dot: "#F59E0B",
        icon: AlertCircle,
    },
    offer_deadline: {
        label: "Offer Deadline",
        color: "#10B981",
        bg: "#D1FAE5",
        dot: "#10B981",
        icon: CheckCircle,
    },
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// ── Mini Calendar Grid ──────────────────────────────────────────────────────
function MiniCalendar({
    currentMonth,
    events,
    selectedDate,
    onSelectDate,
    onPrevMonth,
    onNextMonth,
}: {
    currentMonth: Date;
    events: CalendarEvent[];
    selectedDate: Date | null;
    onSelectDate: (date: Date) => void;
    onPrevMonth: () => void;
    onNextMonth: () => void;
}) {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);
    const days = eachDayOfInterval({ start: calStart, end: calEnd });

    const eventDates = new Set(events.map((e) => e.date));

    return (
        <Card className="overflow-hidden shadow-sm">
            {/* Month nav */}
            <div className="flex items-center justify-between px-5 pt-5 pb-4">
                <button
                    onClick={onPrevMonth}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)] transition-colors"
                >
                    <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-sm font-semibold text-[var(--foreground)]">
                    {format(currentMonth, "MMMM yyyy")}
                </span>
                <button
                    onClick={onNextMonth}
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)] transition-colors"
                >
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>

            <CardContent className="px-4 pb-5">
                {/* Weekday headers */}
                <div className="grid grid-cols-7 mb-2">
                    {WEEKDAYS.map((d) => (
                        <div
                            key={d}
                            className="text-center text-[10px] font-semibold text-[var(--foreground-subtle)] py-1"
                        >
                            {d}
                        </div>
                    ))}
                </div>

                {/* Day cells */}
                <div className="grid grid-cols-7 gap-y-1">
                    {days.map((day) => {
                        const key = format(day, "yyyy-MM-dd");
                        const hasEvent = eventDates.has(key);
                        const isCurrentMonth = isSameMonth(day, currentMonth);
                        const isSelected = selectedDate ? isSameDay(day, selectedDate) : false;
                        const today = dfIsToday(day);

                        return (
                            <button
                                key={key}
                                onClick={() => onSelectDate(day)}
                                className={cn(
                                    "relative flex flex-col items-center justify-center w-8 h-8 mx-auto text-xs font-medium transition-all duration-150",
                                    !isCurrentMonth && "opacity-25",
                                    today && !isSelected && "text-[var(--accent)] font-extrabold",
                                    isSelected
                                        ? "bg-[var(--accent)] text-white rounded-full shadow-[0_0_0_3px_var(--accent-light)]"
                                        : today
                                            ? "rounded-full ring-2 ring-[var(--accent)] ring-offset-1 text-[var(--accent)]"
                                            : "rounded-lg hover:bg-[var(--surface-secondary)] text-[var(--foreground)]"
                                )}
                            >
                                {format(day, "d")}
                                {hasEvent && (
                                    <span
                                        className={cn(
                                            "absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full",
                                            isSelected ? "bg-white/80" : "bg-[var(--accent)]"
                                        )}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </CardContent>
        </Card>
    );
}

// ── Event Card ──────────────────────────────────────────────────────────────
function EventCard({ event, delay }: { event: CalendarEvent; delay: number }) {
    const config = eventTypeConfig[event.type];
    const Icon = config.icon;
    const relative = daysFromNow(event.date);
    const isPast = new Date(event.date + "T23:59:59") < new Date();

    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ delay, duration: 0.3 }}
            whileHover={{ scale: 1.01 }}
            className={cn(
                "group flex items-start gap-4 p-4 rounded-2xl border transition-all duration-200",
                isPast
                    ? "opacity-50 bg-[var(--surface)] border-[var(--border)]"
                    : "bg-[var(--surface)] border-[var(--border)] hover:border-[var(--accent)] hover:shadow-[var(--shadow-md)]"
            )}
        >
            {/* Color bar */}
            <div
                className="w-1 self-stretch rounded-full shrink-0"
                style={{ backgroundColor: config.color }}
            />

            <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 shadow-sm"
                style={{
                    background: `linear-gradient(135deg, ${config.color}20, ${config.color}08)`,
                    color: config.color,
                    border: `1px solid ${config.color}20`,
                }}
            >
                <Icon className="w-4 h-4" />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <p className="text-sm font-semibold text-[var(--foreground)] leading-tight">
                            {event.companyName}
                        </p>
                        <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{event.roleTitle}</p>
                    </div>
                    <div className="shrink-0 text-right">
                        <span
                            className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                            style={{ color: config.color, backgroundColor: config.bg }}
                        >
                            {relative}
                        </span>
                        <p className="text-[10px] text-[var(--foreground-subtle)] mt-1">
                            {formatDate(event.date)}
                        </p>
                    </div>
                </div>
                <div className="mt-2 flex items-center gap-2 flex-wrap">
                    <span
                        className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                        style={{ color: config.color, backgroundColor: config.bg }}
                    >
                        {config.label}
                    </span>
                    {event.notes && (
                        <span className="text-[11px] text-[var(--foreground-muted)] truncate max-w-[200px]">
                            {event.notes}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

// ── Legend ───────────────────────────────────────────────────────────────────
function Legend() {
    return (
        <div className="flex flex-wrap gap-3">
            {Object.entries(eventTypeConfig).map(([, cfg]) => (
                <div key={cfg.label} className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cfg.dot }} />
                    <span className="text-xs text-[var(--foreground-muted)]">{cfg.label}</span>
                </div>
            ))}
        </div>
    );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function CalendarPage() {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const today = new Date();

    const events = mockCalendarEvents;

    const filteredEvents = selectedDate
        ? events.filter((e) => isSameDay(new Date(e.date + "T00:00:00"), selectedDate))
        : events;

    const upcoming = events
        .filter((e) => new Date(e.date + "T23:59:59") >= today)
        .sort((a, b) => a.date.localeCompare(b.date));

    const past = events
        .filter((e) => new Date(e.date + "T23:59:59") < today)
        .sort((a, b) => b.date.localeCompare(a.date));

    const displayEvents = selectedDate ? filteredEvents : upcoming;
    const displayLabel = selectedDate
        ? `Events on ${format(selectedDate, "MMMM d, yyyy")}`
        : `Upcoming (${upcoming.length})`;

    return (
        <div className="space-y-6">
            {/* Gradient Banner Header */}
            <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="relative rounded-2xl overflow-hidden"
                style={{ background: "linear-gradient(135deg, #065F46 0%, #064E3B 50%, #1E3A5F 100%)" }}
            >
                {/* Dot pattern overlay */}
                <div
                    className="absolute inset-0 opacity-[0.06]"
                    style={{
                        backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                    }}
                />
                <div className="relative px-6 py-5 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                            <Sparkles className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">Calendar</h2>
                            <p className="text-sm text-white/60 mt-0.5">Track interviews, deadlines &amp; follow-ups</p>
                        </div>
                    </div>
                    <Legend />
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6 items-start">
                {/* LEFT — Mini calendar + stats */}
                <div className="space-y-4">
                    <MiniCalendar
                        currentMonth={currentMonth}
                        events={events}
                        selectedDate={selectedDate}
                        onSelectDate={(d) => setSelectedDate(isSameDay(d, selectedDate ?? new Date(0)) ? null : d)}
                        onPrevMonth={() => setCurrentMonth((m) => subMonths(m, 1))}
                        onNextMonth={() => setCurrentMonth((m) => addMonths(m, 1))}
                    />

                    {/* Quick stats */}
                    <div className="grid grid-cols-2 gap-3">
                        {[
                            { label: "Upcoming", value: upcoming.length, color: "#7C3AED" },
                            { label: "Past", value: past.length, color: "#64748B" },
                            { label: "Interviews", value: events.filter((e) => e.type === "interview").length, color: "#3B82F6" },
                            { label: "Deadlines", value: events.filter((e) => e.type === "deadline" || e.type === "offer_deadline").length, color: "#F59E0B" },
                        ].map((stat, i) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 + i * 0.05, duration: 0.35, ease: "easeOut" }}
                                className="relative overflow-hidden bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-4 text-center hover:shadow-[var(--shadow-sm)] hover:-translate-y-0.5 transition-all duration-200"
                            >
                                <div className="absolute inset-x-0 top-0 h-0.5 rounded-t-2xl" style={{ background: stat.color }} />
                                <div className="text-2xl font-extrabold tabular-nums" style={{ color: stat.color }}>
                                    {stat.value}
                                </div>
                                <div className="text-[11px] text-[var(--foreground-muted)] font-medium mt-0.5">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>

                    {selectedDate && (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            onClick={() => setSelectedDate(null)}
                            className="w-full text-xs text-[var(--accent)] hover:underline py-2"
                        >
                            Clear date filter · Show all upcoming
                        </motion.button>
                    )}
                </div>

                {/* RIGHT — Event list */}
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-[var(--foreground)]">{displayLabel}</h3>
                        {selectedDate && (
                            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[var(--accent)] text-white shadow-sm">
                                {format(selectedDate, "MMM d")}
                            </span>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        {displayEvents.length > 0 ? (
                            <motion.div
                                key={selectedDate?.toISOString() ?? "all"}
                                className="space-y-3"
                            >
                                {displayEvents.map((event, i) => (
                                    <EventCard key={event.id} event={event} delay={i * 0.05} />
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center py-16 text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4" style={{ background: "linear-gradient(135deg, var(--accent-light), #EDE9FE)" }}>
                                    <Calendar className="w-7 h-7" style={{ color: "var(--accent)" }} />
                                </div>
                                <p className="text-sm font-semibold text-[var(--foreground)]">No events</p>
                                <p className="text-xs text-[var(--foreground-muted)] mt-1">
                                    {selectedDate
                                        ? "Nothing scheduled on this day"
                                        : "You're all caught up for now"}
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Past section (only when not filtering by date) */}
                    {!selectedDate && past.length > 0 && (
                        <div className="pt-2">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="h-px flex-1 bg-[var(--border)]" />
                                <h3 className="text-[11px] font-bold uppercase tracking-widest text-[var(--foreground-subtle)]">
                                    Past Events ({past.length})
                                </h3>
                                <div className="h-px flex-1 bg-[var(--border)]" />
                            </div>
                            <div className="space-y-3">
                                {past.map((event, i) => (
                                    <EventCard key={event.id} event={event} delay={i * 0.03} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
