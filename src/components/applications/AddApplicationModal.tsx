"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useApp } from "@/lib/store";
import {
    APPLICATION_STATUSES,
    ApplicationStatus,
    ApplicationPriority,
    JobType,
    PRIORITIES,
} from "@/lib/types";
import { format } from "date-fns";

interface Props {
    open: boolean;
    onClose: () => void;
}

type Step = 1 | 2 | 3;

const SOURCES = [
    "LinkedIn",
    "Company Website",
    "Referral",
    "Indeed",
    "Glassdoor",
    "Hacker News",
    "Job Board",
    "Campus Recruiting",
    "Cold Email",
    "Other",
];

export function AddApplicationModal({ open, onClose }: Props) {
    const { dispatch } = useApp();
    const [step, setStep] = useState<Step>(1);

    const [form, setForm] = useState({
        companyName: "",
        roleTitle: "",
        location: "",
        remote: false,
        applicationDate: format(new Date(), "yyyy-MM-dd"),
        status: "applied" as ApplicationStatus,
        jobLink: "",
        salary: "",
        contactName: "",
        contactEmail: "",
        notes: "",
        tags: "",
        resumeVersion: "",
        coverLetter: "",
        priority: "medium" as ApplicationPriority,
        source: "LinkedIn",
        jobType: "internship" as JobType,
    });

    const set = (field: string, val: unknown) =>
        setForm((prev) => ({ ...prev, [field]: val }));

    function handleSubmit() {
        if (!form.companyName || !form.roleTitle) {
            toast.error("Company name and role title are required");
            return;
        }
        dispatch({
            type: "ADD_APPLICATION",
            payload: {
                ...form,
                tags: form.tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                companyLogo: `https://logo.clearbit.com/${form.companyName.toLowerCase().replace(/\s+/g, "")}.com`,
            },
        });
        toast.success(`Added ${form.companyName} — ${form.roleTitle}`);
        handleClose();
    }

    function handleClose() {
        setStep(1);
        setForm({
            companyName: "",
            roleTitle: "",
            location: "",
            remote: false,
            applicationDate: format(new Date(), "yyyy-MM-dd"),
            status: "applied",
            jobLink: "",
            salary: "",
            contactName: "",
            contactEmail: "",
            notes: "",
            tags: "",
            resumeVersion: "",
            coverLetter: "",
            priority: "medium",
            source: "LinkedIn",
            jobType: "internship",
        });
        onClose();
    }

    const stepLabels = ["Company & Role", "Details", "Notes"];

    return (
        <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
            <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Add Application</DialogTitle>
                    {/* Step indicator */}
                    <div className="flex items-center gap-2 mt-2">
                        {([1, 2, 3] as Step[]).map((s) => (
                            <React.Fragment key={s}>
                                <div
                                    className={`flex items-center gap-1.5 text-xs font-medium transition-colors ${step === s
                                            ? "text-[var(--accent)]"
                                            : step > s
                                                ? "text-[var(--foreground-muted)]"
                                                : "text-[var(--foreground-subtle)]"
                                        }`}
                                >
                                    <div
                                        className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-semibold transition-all ${step > s
                                                ? "bg-[var(--accent)] text-white"
                                                : step === s
                                                    ? "bg-[var(--accent-light)] text-[var(--accent)] ring-2 ring-[var(--accent)]"
                                                    : "bg-[var(--surface-secondary)] text-[var(--foreground-subtle)]"
                                            }`}
                                    >
                                        {step > s ? "✓" : s}
                                    </div>
                                    <span className="hidden sm:block">{stepLabels[s - 1]}</span>
                                </div>
                                {s < 3 && <div className="flex-1 h-px bg-[var(--border)]" />}
                            </React.Fragment>
                        ))}
                    </div>
                </DialogHeader>

                <div className="space-y-4 py-2">
                    {step === 1 && (
                        <motion.div
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-3"
                        >
                            <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2">
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Company Name *
                                    </label>
                                    <Input
                                        placeholder="e.g. Stripe"
                                        value={form.companyName}
                                        onChange={(e) => set("companyName", e.target.value)}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Role Title *
                                    </label>
                                    <Input
                                        placeholder="e.g. Software Engineering Intern"
                                        value={form.roleTitle}
                                        onChange={(e) => set("roleTitle", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Location
                                    </label>
                                    <Input
                                        placeholder="e.g. San Francisco, CA"
                                        value={form.location}
                                        onChange={(e) => set("location", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Status
                                    </label>
                                    <Select
                                        value={form.status}
                                        onValueChange={(v) => set("status", v as ApplicationStatus)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {APPLICATION_STATUSES.map((s) => (
                                                <SelectItem key={s.value} value={s.value}>
                                                    {s.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Priority
                                    </label>
                                    <Select
                                        value={form.priority}
                                        onValueChange={(v) => set("priority", v as ApplicationPriority)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {PRIORITIES.map((p) => (
                                                <SelectItem key={p.value} value={p.value}>
                                                    {p.label}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Application Date
                                    </label>
                                    <Input
                                        type="date"
                                        value={form.applicationDate}
                                        onChange={(e) => set("applicationDate", e.target.value)}
                                    />
                                </div>
                                <div className="col-span-2 flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="remote"
                                        checked={form.remote}
                                        onChange={(e) => set("remote", e.target.checked)}
                                        className="rounded"
                                    />
                                    <label htmlFor="remote" className="text-sm text-[var(--foreground-muted)]">
                                        Remote position
                                    </label>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-3"
                        >
                            <div className="grid grid-cols-2 gap-3">
                                <div className="col-span-2">
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Job Link / URL
                                    </label>
                                    <Input
                                        type="url"
                                        placeholder="https://..."
                                        value={form.jobLink}
                                        onChange={(e) => set("jobLink", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Salary / Compensation
                                    </label>
                                    <Input
                                        placeholder="e.g. $55/hr"
                                        value={form.salary}
                                        onChange={(e) => set("salary", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Source
                                    </label>
                                    <Select value={form.source} onValueChange={(v) => set("source", v)}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            {SOURCES.map((s) => (
                                                <SelectItem key={s} value={s}>
                                                    {s}
                                                </SelectItem>
                                            ))}
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Recruiter Name
                                    </label>
                                    <Input
                                        placeholder="e.g. Sarah Chen"
                                        value={form.contactName}
                                        onChange={(e) => set("contactName", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Recruiter Email
                                    </label>
                                    <Input
                                        type="email"
                                        placeholder="recruiter@company.com"
                                        value={form.contactEmail}
                                        onChange={(e) => set("contactEmail", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Resume Version
                                    </label>
                                    <Input
                                        placeholder="e.g. Resume_v3_SWE.pdf"
                                        value={form.resumeVersion}
                                        onChange={(e) => set("resumeVersion", e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Cover Letter
                                    </label>
                                    <Input
                                        placeholder="e.g. Stripe_CL.pdf"
                                        value={form.coverLetter}
                                        onChange={(e) => set("coverLetter", e.target.value)}
                                    />
                                </div>
                                <div className="col-span-2">
                                    <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                        Tags{" "}
                                        <span className="text-[var(--foreground-subtle)]">(comma separated)</span>
                                    </label>
                                    <Input
                                        placeholder="e.g. Top Choice, Fintech, Remote"
                                        value={form.tags}
                                        onChange={(e) => set("tags", e.target.value)}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            initial={{ opacity: 0, x: 16 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="space-y-3"
                        >
                            <div>
                                <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">
                                    Notes
                                </label>
                                <Textarea
                                    placeholder="Any notes about this application..."
                                    value={form.notes}
                                    onChange={(e) => set("notes", e.target.value)}
                                    rows={6}
                                />
                            </div>
                        </motion.div>
                    )}
                </div>

                <DialogFooter>
                    <div className="flex gap-2 w-full">
                        {step > 1 && (
                            <Button variant="outline" onClick={() => setStep((s) => (s - 1) as Step)}>
                                Back
                            </Button>
                        )}
                        <div className="flex-1" />
                        {step < 3 ? (
                            <Button
                                onClick={() => {
                                    if (step === 1 && !form.companyName) {
                                        toast.error("Please enter a company name");
                                        return;
                                    }
                                    setStep((s) => (s + 1) as Step);
                                }}
                            >
                                Continue
                            </Button>
                        ) : (
                            <Button onClick={handleSubmit}>Add Application</Button>
                        )}
                    </div>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
