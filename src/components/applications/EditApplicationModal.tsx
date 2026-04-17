"use client";

import React, { useState, useEffect } from "react";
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
    Application,
    PRIORITIES,
} from "@/lib/types";

interface Props {
    open: boolean;
    application: Application | null;
    onClose: () => void;
}

export function EditApplicationModal({ open, application, onClose }: Props) {
    const { dispatch } = useApp();

    const [form, setForm] = useState({
        companyName: "",
        roleTitle: "",
        location: "",
        remote: false,
        applicationDate: "",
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
        source: "",
    });

    useEffect(() => {
        if (application) {
            setForm({
                companyName: application.companyName,
                roleTitle: application.roleTitle,
                location: application.location,
                remote: application.remote,
                applicationDate: application.applicationDate,
                status: application.status,
                jobLink: application.jobLink ?? "",
                salary: application.salary ?? "",
                contactName: application.contactName ?? "",
                contactEmail: application.contactEmail ?? "",
                notes: application.notes ?? "",
                tags: application.tags.join(", "),
                resumeVersion: application.resumeVersion ?? "",
                coverLetter: application.coverLetter ?? "",
                priority: application.priority,
                source: application.source,
            });
        }
    }, [application]);

    const set = (field: string, val: unknown) =>
        setForm((prev) => ({ ...prev, [field]: val }));

    function handleSave() {
        if (!application) return;
        if (!form.companyName || !form.roleTitle) {
            toast.error("Company name and role title are required");
            return;
        }
        dispatch({
            type: "UPDATE_APPLICATION",
            payload: {
                id: application.id,
                updates: {
                    ...form,
                    tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
                },
            },
        });
        toast.success(`Updated ${form.companyName}`);
        onClose();
    }

    return (
        <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
            <DialogContent className="max-w-xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Edit Application</DialogTitle>
                </DialogHeader>

                <div className="space-y-3 py-2">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="col-span-2">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Company Name</label>
                            <Input value={form.companyName} onChange={(e) => set("companyName", e.target.value)} />
                        </div>
                        <div className="col-span-2">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Role Title</label>
                            <Input value={form.roleTitle} onChange={(e) => set("roleTitle", e.target.value)} />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Status</label>
                            <Select value={form.status} onValueChange={(v) => set("status", v as ApplicationStatus)}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {APPLICATION_STATUSES.map((s) => (
                                        <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Priority</label>
                            <Select value={form.priority} onValueChange={(v) => set("priority", v as ApplicationPriority)}>
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {PRIORITIES.map((p) => (
                                        <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Location</label>
                            <Input value={form.location} onChange={(e) => set("location", e.target.value)} />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Salary</label>
                            <Input value={form.salary} onChange={(e) => set("salary", e.target.value)} />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Recruiter Name</label>
                            <Input value={form.contactName} onChange={(e) => set("contactName", e.target.value)} />
                        </div>
                        <div>
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Recruiter Email</label>
                            <Input type="email" value={form.contactEmail} onChange={(e) => set("contactEmail", e.target.value)} />
                        </div>
                        <div className="col-span-2">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Job Link</label>
                            <Input type="url" value={form.jobLink} onChange={(e) => set("jobLink", e.target.value)} />
                        </div>
                        <div className="col-span-2">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Tags (comma separated)</label>
                            <Input value={form.tags} onChange={(e) => set("tags", e.target.value)} />
                        </div>
                        <div className="col-span-2">
                            <label className="text-xs font-medium text-[var(--foreground-muted)] mb-1.5 block">Notes</label>
                            <Textarea value={form.notes} onChange={(e) => set("notes", e.target.value)} rows={4} />
                        </div>
                    </div>
                </div>

                <DialogFooter>
                    <Button variant="outline" onClick={onClose}>Cancel</Button>
                    <Button onClick={handleSave}>Save Changes</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
