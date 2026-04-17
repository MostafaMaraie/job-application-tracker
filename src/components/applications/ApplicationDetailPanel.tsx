"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    X,
    ExternalLink,
    Mail,
    MapPin,
    Calendar,
    DollarSign,
    Tag,
    User,
    FileText,
    Edit,
    Trash2,
    Archive,
    CheckCircle2,
    Clock,
} from "lucide-react";
import { useApp, useApplicationById } from "@/lib/store";
import { Application, APPLICATION_STATUSES } from "@/lib/types";
import { formatDate, daysAgo, getPriorityConfig, getStatusConfig } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Props {
    applicationId: string | null;
    onClose: () => void;
    onEdit: (app: Application) => void;
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string }) {
    if (!value) return null;
    return (
        <div className="flex items-start gap-3 py-2.5 border-b border-[var(--border)] last:border-0">
            <div
                className="mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: "var(--surface-secondary)", color: "var(--foreground-muted)" }}
            >
                {icon}
            </div>
            <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--foreground-subtle)]">{label}</div>
                <div className="text-sm text-[var(--foreground)] font-medium mt-0.5 break-words">{value}</div>
            </div>
        </div>
    );
}

export function ApplicationDetailPanel({ applicationId, onClose, onEdit }: Props) {
    const app = useApplicationById(applicationId ?? "");
    const { dispatch } = useApp();

    function handleArchive() {
        if (!app) return;
        dispatch({ type: "ARCHIVE_APPLICATION", payload: app.id });
        toast.success("Application archived");
        onClose();
    }

    function handleDelete() {
        if (!app) return;
        dispatch({ type: "DELETE_APPLICATION", payload: app.id });
        toast.success("Application deleted");
        onClose();
    }

    const priority = app ? getPriorityConfig(app.priority) : null;

    return (
        <AnimatePresence>
            {applicationId && app && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/30 z-40"
                        onClick={onClose}
                    />

                    {/* Panel */}
                    <motion.aside
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 28, stiffness: 300 }}
                        className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-[var(--surface)] border-l border-[var(--border)] z-50 overflow-y-auto shadow-[var(--shadow-xl)]"
                    >
                        {/* Header */}
                        <div className="sticky top-0 bg-[var(--surface)]/95 backdrop-blur-sm px-5 py-4 border-b border-[var(--border)] flex items-start justify-between gap-3 z-10">
                            <div className="flex items-start gap-3">
                                <div className="w-10 h-10 rounded-xl bg-[var(--surface-secondary)] border border-[var(--border)] flex items-center justify-center overflow-hidden shrink-0">
                                    {app.companyLogo ? (
                                        <img
                                            src={app.companyLogo}
                                            alt={app.companyName}
                                            className="w-8 h-8 object-contain"
                                            onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }}
                                        />
                                    ) : (
                                        <span className="text-sm font-bold text-[var(--foreground-muted)]">{app.companyName[0]}</span>
                                    )}
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-[var(--foreground)] leading-tight">{app.companyName}</h2>
                                    <p className="text-sm text-[var(--foreground-muted)]">{app.roleTitle}</p>
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" onClick={onClose}>
                                <X className="w-4 h-4" />
                            </Button>
                        </div>

                        <div className="p-5 space-y-6">
                            {/* Status + Priority */}
                            <div className="flex items-center gap-2 flex-wrap">
                                <StatusBadge status={app.status} />
                                {priority && (
                                    <span
                                        className="text-xs font-medium px-2 py-0.5 rounded-full border"
                                        style={{ color: priority.color, borderColor: `${priority.color}30`, backgroundColor: `${priority.color}10` }}
                                    >
                                        {priority.label} priority
                                    </span>
                                )}
                                {app.remote && (
                                    <span className="text-xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-medium border border-emerald-200">
                                        Remote
                                    </span>
                                )}
                            </div>

                            {/* Info grid */}
                            <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--background)] px-3">
                                <InfoRow icon={<MapPin className="w-3.5 h-3.5" />} label="Location" value={app.location} />
                                <InfoRow icon={<Calendar className="w-3.5 h-3.5" />} label="Applied" value={`${formatDate(app.applicationDate)} (${daysAgo(app.applicationDate)})`} />
                                <InfoRow icon={<DollarSign className="w-3.5 h-3.5" />} label="Salary" value={app.salary} />
                                <InfoRow icon={<User className="w-3.5 h-3.5" />} label="Recruiter" value={app.contactName} />
                                <InfoRow icon={<Mail className="w-3.5 h-3.5" />} label="Email" value={app.contactEmail} />
                                <InfoRow icon={<FileText className="w-3.5 h-3.5" />} label="Resume" value={app.resumeVersion} />
                                <InfoRow icon={<FileText className="w-3.5 h-3.5" />} label="Cover Letter" value={app.coverLetter} />
                                {app.jobLink && (
                                    <div className="flex items-start gap-3 py-2.5">
                                        <div className="mt-0.5 shrink-0 w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--surface-secondary)", color: "var(--foreground-muted)" }}>
                                            <ExternalLink className="w-3.5 h-3.5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="text-[10px] font-semibold uppercase tracking-wide text-[var(--foreground-subtle)]">Job Link</div>
                                            <a
                                                href={app.jobLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="text-sm text-[var(--accent)] hover:underline font-medium mt-0.5 block truncate"
                                            >
                                                {app.jobLink}
                                            </a>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Tags */}
                            {app.tags.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-2 mb-2.5">
                                        <div className="w-1 h-4 rounded-full bg-pink-500" />
                                        <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Tags</span>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {app.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-xs px-2.5 py-1 rounded-full bg-[var(--surface-secondary)] text-[var(--foreground-muted)] border border-[var(--border)]"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Notes */}
                            {app.notes && (
                                <div>
                                    <div className="flex items-center gap-2 mb-2.5">
                                        <div className="w-1 h-4 rounded-full bg-[var(--accent)]" />
                                        <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Notes</span>
                                    </div>
                                    <div className="text-sm text-[var(--foreground)] bg-[var(--surface-secondary)] rounded-xl p-3 border border-[var(--border)] leading-relaxed whitespace-pre-wrap">
                                        {app.notes}
                                    </div>
                                </div>
                            )}

                            {/* Interviews */}
                            {app.interviews.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-1 h-4 rounded-full bg-blue-500" />
                                        <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Interviews</span>
                                        <span className="ml-auto text-xs font-semibold text-[var(--foreground-muted)] bg-[var(--surface-secondary)] px-2 py-0.5 rounded-full">{app.interviews.length}</span>
                                    </div>
                                    <div className="space-y-2">
                                        {app.interviews.map((iv) => (
                                            <div
                                                key={iv.id}
                                                className="flex items-start gap-3 p-3 rounded-xl bg-[var(--surface-secondary)] border border-[var(--border)]"
                                            >
                                                <div className={`mt-0.5 ${iv.completed ? "text-emerald-500" : "text-[var(--accent)]"}`}>
                                                    {iv.completed ? <CheckCircle2 className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="text-sm font-semibold text-[var(--foreground)]">{iv.round}</div>
                                                    <div className="text-xs text-[var(--foreground-muted)] mt-0.5">
                                                        {formatDate(iv.date)} · {iv.type}
                                                    </div>
                                                    {iv.notes && (
                                                        <div className="text-xs text-[var(--foreground-subtle)] mt-1">{iv.notes}</div>
                                                    )}
                                                </div>
                                                {iv.completed && (
                                                    <span className="text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded-full">Done</span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Activity log */}
                            {app.activityLog.length > 0 && (
                                <div>
                                    <div className="flex items-center gap-2 mb-3">
                                        <div className="w-1 h-4 rounded-full bg-amber-500" />
                                        <span className="text-xs font-bold text-[var(--foreground)] uppercase tracking-wider">Activity</span>
                                    </div>
                                    <div className="space-y-3">
                                        {[...app.activityLog].reverse().map((entry) => (
                                            <div key={entry.id} className="flex gap-3 items-start">
                                                <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                                                <div>
                                                    <div className="text-sm text-[var(--foreground)]">{entry.description}</div>
                                                    <div className="text-xs text-[var(--foreground-subtle)] mt-0.5">{daysAgo(entry.timestamp)}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Actions */}
                            <div className="flex gap-2 pt-2 border-t border-[var(--border)]">
                                <Button variant="outline" className="flex-1" onClick={() => onEdit(app)}>
                                    <Edit className="w-4 h-4 mr-2" />
                                    Edit
                                </Button>
                                <Button variant="outline" onClick={handleArchive}>
                                    <Archive className="w-4 h-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                    onClick={handleDelete}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}
