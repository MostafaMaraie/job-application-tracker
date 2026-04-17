"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    User,
    Bell,
    Palette,
    Briefcase,
    Search,
    Camera,
    Check,
    Moon,
    Sun,
    Monitor,
    ChevronRight,
    Shield,
    Download,
    Trash2,
    Sparkles,
    Settings,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { getInitials, cn } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// ── Types ─────────────────────────────────────────────────────────────────────
type Section = "profile" | "career" | "search" | "notifications" | "appearance" | "account";

const navItems: { id: Section; label: string; icon: React.ElementType }[] = [
    { id: "profile", label: "Profile", icon: User },
    { id: "career", label: "Career Preferences", icon: Briefcase },
    { id: "search", label: "Job Search", icon: Search },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "account", label: "Account & Data", icon: Shield },
];

// ── Toggle switch ─────────────────────────────────────────────────────────────
function Toggle({
    enabled,
    onChange,
}: {
    enabled: boolean;
    onChange: (v: boolean) => void;
}) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={enabled}
            onClick={() => onChange(!enabled)}
            className={cn(
                "relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none",
                enabled ? "bg-[var(--accent)]" : "bg-[var(--border)]"
            )}
        >
            <motion.span
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={cn(
                    "inline-block h-4 w-4 rounded-full bg-white shadow-md",
                    enabled ? "translate-x-6" : "translate-x-1"
                )}
            />
        </button>
    );
}

// ── Notification Row ──────────────────────────────────────────────────────────
function NotifRow({
    label,
    desc,
    value,
    onChange,
}: {
    label: string;
    desc: string;
    value: boolean;
    onChange: (v: boolean) => void;
}) {
    return (
        <div className="flex items-start justify-between gap-4 py-4 border-b border-[var(--border)] last:border-0">
            <div>
                <p className="text-sm font-medium text-[var(--foreground)]">{label}</p>
                <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{desc}</p>
            </div>
            <Toggle enabled={value} onChange={onChange} />
        </div>
    );
}

// ── Save Banner ───────────────────────────────────────────────────────────────
function SaveBanner({ visible, onSave }: { visible: boolean; onSave: () => void }) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    initial={{ y: 80, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 80, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4 px-5 py-3 rounded-2xl bg-[var(--foreground)] text-[var(--background)] shadow-[var(--shadow-xl)]"
                >
                    <span className="text-sm font-medium">You have unsaved changes</span>
                    <Button size="sm" className="bg-white text-[var(--foreground)] hover:bg-white/90" onClick={onSave}>
                        Save changes
                    </Button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// ── Profile Section ───────────────────────────────────────────────────────────
function ProfileSection({
    onDirty,
}: {
    onDirty: () => void;
}) {
    const { state, dispatch } = useApp();
    const user = state.user;
    const [name, setName] = useState(user.name);
    const [email, setEmail] = useState(user.email);
    const [headline, setHeadline] = useState(user.headline ?? "");
    const [location, setLocation] = useState(user.location ?? "");

    function handleChange(setter: React.Dispatch<React.SetStateAction<string>>, val: string) {
        setter(val);
        onDirty();
    }

    return (
        <div className="space-y-6">
            {/* Avatar */}
            <Card>
                <CardHeader>
                    <CardTitle>Profile Photo</CardTitle>
                    <CardDescription>Your photo will appear across the app</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-5">
                        <div className="relative">
                            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[var(--accent)] to-purple-400 flex items-center justify-center text-white text-2xl font-bold shadow-[var(--shadow-md)]">
                                {getInitials(user.name)}
                            </div>
                            <button className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-[var(--surface)] border-2 border-[var(--background)] shadow flex items-center justify-center text-[var(--foreground-muted)] hover:text-[var(--accent)] transition-colors">
                                <Camera className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <div>
                            <p className="text-sm font-semibold text-[var(--foreground)]">{user.name}</p>
                            <p className="text-xs text-[var(--foreground-muted)] mt-0.5">{user.email}</p>
                            <button className="mt-2 text-xs text-[var(--accent)] hover:underline">
                                Upload photo
                            </button>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Personal info */}
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your name, email, and contact info</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Full Name
                            </label>
                            <Input
                                value={name}
                                onChange={(e) => handleChange(setName, e.target.value)}
                                placeholder="Your name"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Email Address
                            </label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => handleChange(setEmail, e.target.value)}
                                placeholder="you@example.com"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Headline
                            </label>
                            <Input
                                value={headline}
                                onChange={(e) => handleChange(setHeadline, e.target.value)}
                                placeholder="e.g. Software Engineer"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Location
                            </label>
                            <Input
                                value={location}
                                onChange={(e) => handleChange(setLocation, e.target.value)}
                                placeholder="e.g. San Francisco, CA"
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

// ── Career Preferences ────────────────────────────────────────────────────────
function CareerSection({ onDirty }: { onDirty: () => void }) {
    const [roles, setRoles] = useState(["Software Engineer", "Full Stack Developer"]);
    const [newRole, setNewRole] = useState("");
    const [salaryMin, setSalaryMin] = useState("120000");
    const [salaryMax, setSalaryMax] = useState("180000");

    const workTypes = ["Remote", "Hybrid", "On-site"];
    const [selectedWork, setSelectedWork] = useState<string[]>(["Remote", "Hybrid"]);
    const levels = ["Junior", "Mid-level", "Senior", "Staff", "Principal", "Manager"];
    const [selectedLevel, setSelectedLevel] = useState("Senior");

    function addRole() {
        if (newRole.trim()) {
            setRoles((r) => [...r, newRole.trim()]);
            setNewRole("");
            onDirty();
        }
    }

    function removeRole(r: string) {
        setRoles((prev) => prev.filter((x) => x !== r));
        onDirty();
    }

    function toggleWork(w: string) {
        setSelectedWork((prev) =>
            prev.includes(w) ? prev.filter((x) => x !== w) : [...prev, w]
        );
        onDirty();
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Target Roles</CardTitle>
                    <CardDescription>Roles you're actively applying for</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                        {roles.map((r) => (
                            <span
                                key={r}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-[var(--accent)] text-white"
                            >
                                {r}
                                <button
                                    onClick={() => removeRole(r)}
                                    className="w-3.5 h-3.5 rounded-full opacity-70 hover:opacity-100 flex items-center justify-center"
                                >
                                    ×
                                </button>
                            </span>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <Input
                            value={newRole}
                            onChange={(e) => setNewRole(e.target.value)}
                            onKeyDown={(e) => e.key === "Enter" && addRole()}
                            placeholder="Add a role..."
                        />
                        <Button onClick={addRole} size="sm">
                            Add
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Salary Range</CardTitle>
                    <CardDescription>Your target annual compensation (USD)</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Minimum
                            </label>
                            <Input
                                value={salaryMin}
                                onChange={(e) => { setSalaryMin(e.target.value); onDirty(); }}
                                placeholder="120000"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Maximum
                            </label>
                            <Input
                                value={salaryMax}
                                onChange={(e) => { setSalaryMax(e.target.value); onDirty(); }}
                                placeholder="180000"
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Work Arrangement</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2 flex-wrap">
                        {workTypes.map((w) => (
                            <button
                                key={w}
                                onClick={() => toggleWork(w)}
                                className={cn(
                                    "px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-150",
                                    selectedWork.includes(w)
                                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                                        : "bg-[var(--surface)] text-[var(--foreground)] border-[var(--border)] hover:border-[var(--accent)]"
                                )}
                            >
                                {w}
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Experience Level</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-2 flex-wrap">
                        {levels.map((l) => (
                            <button
                                key={l}
                                onClick={() => { setSelectedLevel(l); onDirty(); }}
                                className={cn(
                                    "px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-150",
                                    selectedLevel === l
                                        ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                                        : "bg-[var(--surface)] text-[var(--foreground)] border-[var(--border)] hover:border-[var(--accent)]"
                                )}
                            >
                                {l}
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

// ── Job Search ─────────────────────────────────────────────────────────────────
function SearchSection({ onDirty }: { onDirty: () => void }) {
    const [dailyGoal, setDailyGoal] = useState("3");
    const [weeklyGoal, setWeeklyGoal] = useState("15");
    const [followUpDays, setFollowUpDays] = useState("7");
    const [autoArchive, setAutoArchive] = useState(true);

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Application Goals</CardTitle>
                    <CardDescription>Stay accountable with daily and weekly targets</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Daily Applications
                            </label>
                            <Input
                                type="number"
                                min={1}
                                value={dailyGoal}
                                onChange={(e) => { setDailyGoal(e.target.value); onDirty(); }}
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                                Weekly Applications
                            </label>
                            <Input
                                type="number"
                                min={1}
                                value={weeklyGoal}
                                onChange={(e) => { setWeeklyGoal(e.target.value); onDirty(); }}
                            />
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Follow-up Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1.5">
                        <label className="text-xs font-medium text-[var(--foreground-muted)] uppercase tracking-wide">
                            Follow-up after (days)
                        </label>
                        <Input
                            type="number"
                            min={1}
                            max={30}
                            value={followUpDays}
                            onChange={(e) => { setFollowUpDays(e.target.value); onDirty(); }}
                            className="max-w-[120px]"
                        />
                        <p className="text-xs text-[var(--foreground-muted)]">
                            A reminder will appear after {followUpDays} days of no response
                        </p>
                    </div>
                    <NotifRow
                        label="Auto-archive stale applications"
                        desc="Automatically move ghosted applications to archive after 60 days"
                        value={autoArchive}
                        onChange={(v) => { setAutoArchive(v); onDirty(); }}
                    />
                </CardContent>
            </Card>
        </div>
    );
}

// ── Notifications ─────────────────────────────────────────────────────────────
function NotificationsSection({ onDirty }: { onDirty: () => void }) {
    const [email, setEmail] = useState(true);
    const [browser, setBrowser] = useState(false);
    const [interview, setInterview] = useState(true);
    const [deadline, setDeadline] = useState(true);
    const [weekly, setWeekly] = useState(true);
    const [tips, setTips] = useState(false);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Notification Preferences</CardTitle>
                <CardDescription>Choose what you want to be notified about</CardDescription>
            </CardHeader>
            <CardContent>
                <NotifRow label="Email notifications" desc="Receive summaries and reminders via email" value={email} onChange={(v) => { setEmail(v); onDirty(); }} />
                <NotifRow label="Browser notifications" desc="Desktop push notifications while using the app" value={browser} onChange={(v) => { setBrowser(v); onDirty(); }} />
                <NotifRow label="Interview reminders" desc="Get reminded 24h and 1h before an interview" value={interview} onChange={(v) => { setInterview(v); onDirty(); }} />
                <NotifRow label="Deadline alerts" desc="Alerts when offer or application deadlines approach" value={deadline} onChange={(v) => { setDeadline(v); onDirty(); }} />
                <NotifRow label="Weekly digest" desc="A summary of your job search progress every Monday" value={weekly} onChange={(v) => { setWeekly(v); onDirty(); }} />
                <NotifRow label="Tips & insights" desc="Personalized job search tips based on your activity" value={tips} onChange={(v) => { setTips(v); onDirty(); }} />
            </CardContent>
        </Card>
    );
}

// ── Appearance ─────────────────────────────────────────────────────────────────
function AppearanceSection({ onDirty }: { onDirty: () => void }) {
    const { state, dispatch } = useApp();
    const current = state.theme;

    const themes = [
        { id: "light" as const, label: "Light", icon: Sun },
        { id: "dark" as const, label: "Dark", icon: Moon },
        { id: "system" as const, label: "System", icon: Monitor },
    ];

    const accents = [
        { label: "Violet", value: "#7C3AED" },
        { label: "Blue", value: "#2563EB" },
        { label: "Emerald", value: "#059669" },
        { label: "Rose", value: "#E11D48" },
        { label: "Orange", value: "#EA580C" },
    ];
    const [selectedAccent, setSelectedAccent] = useState("#7C3AED");

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Theme</CardTitle>
                    <CardDescription>Choose your preferred color scheme</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-3 gap-3">
                        {themes.map(({ id, label, icon: Icon }) => {
                            const previewBg = id === "light" ? "#F8FAFC" : id === "dark" ? "#0F172A" : "linear-gradient(135deg, #F8FAFC 50%, #0F172A 50%)";
                            const previewBorder = id === "light" ? "#E2E8F0" : id === "dark" ? "#1E293B" : "#7C3AED30";
                            return (
                                <button
                                    key={id}
                                    onClick={() => {
                                        dispatch({ type: "SET_THEME", payload: id });
                                        onDirty();
                                    }}
                                    className={cn(
                                        "flex flex-col items-center gap-2.5 p-4 rounded-2xl border-2 transition-all duration-200 hover:-translate-y-0.5",
                                        current === id
                                            ? "border-[var(--accent)] shadow-[0_0_0_1px_var(--accent)]"
                                            : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]/50"
                                    )}
                                >
                                    {/* Mini preview */}
                                    <div
                                        className="w-full h-10 rounded-lg border overflow-hidden"
                                        style={{ background: previewBg, borderColor: previewBorder }}
                                    >
                                        <div className="flex gap-1 p-1.5">
                                            <div className="w-2 h-2 rounded-full" style={{ background: id === "dark" ? "#334155" : "#CBD5E1" }} />
                                            <div className="flex-1 h-2 rounded" style={{ background: id === "dark" ? "#1E293B" : "#E2E8F0" }} />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Icon className={cn("w-3.5 h-3.5", current === id ? "text-[var(--accent)]" : "text-[var(--foreground-muted)]")} />
                                        <span className={cn("text-sm font-medium", current === id ? "text-[var(--accent)]" : "text-[var(--foreground)]")}>
                                            {label}
                                        </span>
                                        {current === id && <Check className="w-3 h-3 text-[var(--accent)]" />}
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Accent Color</CardTitle>
                    <CardDescription>Customize the primary color used across the app</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex gap-3">
                        {accents.map((acc) => (
                            <button
                                key={acc.value}
                                onClick={() => { setSelectedAccent(acc.value); onDirty(); }}
                                title={acc.label}
                                className="relative w-9 h-9 rounded-full border-2 border-transparent transition-transform hover:scale-110"
                                style={{
                                    backgroundColor: acc.value,
                                    borderColor: selectedAccent === acc.value ? acc.value : "transparent",
                                    boxShadow: selectedAccent === acc.value ? `0 0 0 3px white, 0 0 0 5px ${acc.value}` : "none",
                                }}
                            >
                                {selectedAccent === acc.value && (
                                    <Check className="w-3.5 h-3.5 text-white absolute inset-0 m-auto" />
                                )}
                            </button>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

// ── Account & Data ─────────────────────────────────────────────────────────────
function AccountSection() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Export Data</CardTitle>
                    <CardDescription>Download all your applications as a CSV file</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="outline" className="flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Export as CSV
                    </Button>
                </CardContent>
            </Card>

            <Card className="border-red-200 dark:border-red-900/50">
                <CardHeader>
                    <CardTitle className="text-red-600 dark:text-red-400">Danger Zone</CardTitle>
                    <CardDescription>Irreversible actions — proceed with caution</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex items-center justify-between py-3 border-b border-[var(--border)]">
                        <div>
                            <p className="text-sm font-medium text-[var(--foreground)]">Delete all applications</p>
                            <p className="text-xs text-[var(--foreground-muted)]">Permanently remove all data from this account</p>
                        </div>
                        <Button variant="destructive" size="sm" className="flex items-center gap-1.5">
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete all
                        </Button>
                    </div>
                    <div className="flex items-center justify-between py-3">
                        <div>
                            <p className="text-sm font-medium text-[var(--foreground)]">Delete account</p>
                            <p className="text-xs text-[var(--foreground-muted)]">Permanently close your Trackr account</p>
                        </div>
                        <Button variant="destructive" size="sm" className="flex items-center gap-1.5">
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete account
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

// ── Main ───────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
    const [activeSection, setActiveSection] = useState<Section>("profile");
    const [isDirty, setIsDirty] = useState(false);
    const [saved, setSaved] = useState(false);

    function handleDirty() {
        setIsDirty(true);
        setSaved(false);
    }

    function handleSave() {
        setIsDirty(false);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    }

    const sectionContent: Record<Section, React.ReactNode> = {
        profile: <ProfileSection onDirty={handleDirty} />,
        career: <CareerSection onDirty={handleDirty} />,
        search: <SearchSection onDirty={handleDirty} />,
        notifications: <NotificationsSection onDirty={handleDirty} />,
        appearance: <AppearanceSection onDirty={handleDirty} />,
        account: <AccountSection />,
    };

    return (
        <>
            <div className="space-y-6">
                {/* Gradient Banner Header */}
                <motion.div
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="relative rounded-2xl overflow-hidden"
                    style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #312E81 40%, #1E3A5F 100%)" }}
                >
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
                                <Settings className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h2 className="text-xl font-bold text-white">Settings</h2>
                                <p className="text-sm text-white/60 mt-0.5">Manage your profile, preferences &amp; account</p>
                            </div>
                        </div>
                        {saved && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 text-white text-sm font-medium backdrop-blur-sm border border-white/20"
                            >
                                <Check className="w-4 h-4" />
                                Saved!
                            </motion.div>
                        )}
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-6 items-start">
                    {/* Sidebar nav */}
                    <motion.nav
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.05 }}
                        className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-2 space-y-0.5"
                    >
                        {navItems.map(({ id, label, icon: Icon }) => (
                            <button
                                key={id}
                                onClick={() => setActiveSection(id)}
                                className={cn(
                                    "w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150",
                                    activeSection === id
                                        ? "bg-[var(--accent)] text-white"
                                        : "text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
                                )}
                            >
                                <div className="flex items-center gap-2.5">
                                    <Icon className="w-4 h-4" />
                                    {label}
                                </div>
                                {activeSection !== id && <ChevronRight className="w-3.5 h-3.5 opacity-40" />}
                            </button>
                        ))}
                    </motion.nav>

                    {/* Content */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeSection}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.2 }}
                        >
                            {sectionContent[activeSection]}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>

            <SaveBanner visible={isDirty} onSave={handleSave} />
        </>
    );
}
