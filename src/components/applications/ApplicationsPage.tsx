"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutGrid,
    List,
    Plus,
    ExternalLink,
    Edit,
    Trash2,
    Archive,
    MapPin,
    Calendar,
    Briefcase,
    Sparkles,
    Filter,
} from "lucide-react";
import { useApp } from "@/lib/store";
import { Application, APPLICATION_STATUSES, ApplicationStatus } from "@/lib/types";
import { daysAgo, formatDate, getStatusConfig, getPriorityConfig, cn } from "@/lib/utils";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { AddApplicationModal } from "@/components/applications/AddApplicationModal";
import { EditApplicationModal } from "@/components/applications/EditApplicationModal";
import { DeleteConfirmDialog } from "@/components/applications/DeleteConfirmDialog";
import { ApplicationDetailPanel } from "@/components/applications/ApplicationDetailPanel";
import { toast } from "sonner";
import { Search } from "lucide-react";

// ─── Priority dot ─────────────────────────────────────────────────────────────
function PriorityDot({ priority }: { priority: Application["priority"] }) {
    const config = getPriorityConfig(priority);
    return (
        <span
            title={`${config.label} priority`}
            className="inline-block w-2 h-2 rounded-full shrink-0"
            style={{ backgroundColor: config.color, boxShadow: `0 0 0 2px ${config.color}30` }}
        />
    );
}

// ─── Table row ────────────────────────────────────────────────────────────────
function TableRow({
    app,
    onEdit,
    onDelete,
    onArchive,
    onSelect,
    delay,
}: {
    app: Application;
    onEdit: (a: Application) => void;
    onDelete: (a: Application) => void;
    onArchive: (id: string) => void;
    onSelect: (id: string) => void;
    delay: number;
}) {
    return (
        <motion.tr
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.25, ease: "easeOut" }}
            className="group border-b border-[var(--border)] hover:bg-[var(--surface-secondary)] transition-all duration-150 cursor-pointer"
            onClick={() => onSelect(app.id)}
        >
            <td className="py-3.5 px-4">
                <div className="flex items-center gap-3">
                    <PriorityDot priority={app.priority} />
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[var(--surface-secondary)] to-[var(--border)] flex items-center justify-center shrink-0 border border-[var(--border)] overflow-hidden shadow-sm">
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
                    <div>
                        <div className="text-sm font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">{app.companyName}</div>
                        <div className="text-xs text-[var(--foreground-muted)] mt-0.5">{app.roleTitle}</div>
                    </div>
                </div>
            </td>
            <td className="py-3.5 px-4 hidden md:table-cell">
                <div className="flex items-center gap-1.5 text-xs text-[var(--foreground-muted)]">
                    <MapPin className="w-3 h-3 shrink-0" />
                    {app.location || "—"}
                    {app.remote && (
                        <span className="ml-1 text-[10px] bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400 px-1.5 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">Remote</span>
                    )}
                </div>
            </td>
            <td className="py-3.5 px-4">
                <StatusBadge status={app.status} />
            </td>
            <td className="py-3.5 px-4 hidden lg:table-cell">
                <div className="flex items-center gap-1.5 text-xs text-[var(--foreground-muted)]">
                    <Calendar className="w-3 h-3 shrink-0" />
                    {formatDate(app.applicationDate)}
                </div>
            </td>
            <td className="py-3.5 px-4 hidden xl:table-cell">
                <span className="text-xs font-medium text-[var(--foreground-muted)]">
                    {app.salary || "—"}
                </span>
            </td>
            <td className="py-3.5 px-4">
                <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity" onClick={(e) => e.stopPropagation()}>
                    {app.jobLink && (
                        <a href={app.jobLink} target="_blank" rel="noopener noreferrer">
                            <Button variant="ghost" size="icon-sm">
                                <ExternalLink className="w-3.5 h-3.5" />
                            </Button>
                        </a>
                    )}
                    <Button variant="ghost" size="icon-sm" onClick={() => onEdit(app)}>
                        <Edit className="w-3.5 h-3.5" />
                    </Button>
                    <Button variant="ghost" size="icon-sm" onClick={() => onArchive(app.id)}>
                        <Archive className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon-sm"
                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                        onClick={() => onDelete(app)}
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                </div>
            </td>
        </motion.tr>
    );
}

// ─── Kanban column ────────────────────────────────────────────────────────────
function KanbanCard({ app, onEdit, onSelect }: { app: Application; onEdit: (a: Application) => void; onSelect: (id: string) => void }) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ y: -3, boxShadow: "0 8px 24px -4px rgba(0,0,0,0.12)" }}
            transition={{ duration: 0.2 }}
            className="bg-[var(--surface)] border border-[var(--border)] rounded-2xl p-3.5 cursor-pointer group shadow-[var(--shadow-sm)] hover:border-[var(--border-strong)] transition-colors"
            onClick={() => onSelect(app.id)}
        >
            <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[var(--surface-secondary)] to-[var(--border)] overflow-hidden border border-[var(--border)] flex items-center justify-center shrink-0">
                        {app.companyLogo ? (
                            <img src={app.companyLogo} alt={app.companyName} className="w-6 h-6 object-contain"
                                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                        ) : (
                            <span className="text-[10px] font-bold text-[var(--foreground-muted)]">{app.companyName[0]}</span>
                        )}
                    </div>
                    <div>
                        <div className="text-sm font-semibold text-[var(--foreground)] leading-tight">{app.companyName}</div>
                        <div className="text-xs text-[var(--foreground-muted)] leading-tight mt-0.5">{app.roleTitle}</div>
                    </div>
                </div>
                <Button
                    variant="ghost"
                    size="icon-sm"
                    className="opacity-0 group-hover:opacity-100 shrink-0 transition-opacity"
                    onClick={(e) => { e.stopPropagation(); onEdit(app); }}
                >
                    <Edit className="w-3 h-3" />
                </Button>
            </div>

            {app.location && (
                <div className="flex items-center gap-1 mt-2.5 text-[10px] text-[var(--foreground-muted)]">
                    <MapPin className="w-2.5 h-2.5" />
                    {app.location}
                </div>
            )}

            {app.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2.5">
                    {app.tags.slice(0, 2).map((tag) => (
                        <span
                            key={tag}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--foreground-muted)] border border-[var(--border)]"
                        >
                            {tag}
                        </span>
                    ))}
                    {app.tags.length > 2 && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-[var(--surface-secondary)] text-[var(--foreground-subtle)] border border-[var(--border)]">
                            +{app.tags.length - 2}
                        </span>
                    )}
                </div>
            )}

            <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[var(--border)]">
                <PriorityDot priority={app.priority} />
                <span className="text-[10px] text-[var(--foreground-subtle)] font-medium">
                    {daysAgo(app.applicationDate)}
                </span>
            </div>
        </motion.div>
    );
}

function KanbanColumn({
    status,
    apps,
    onEdit,
    onSelect,
}: {
    status: (typeof APPLICATION_STATUSES)[0];
    apps: Application[];
    onEdit: (a: Application) => void;
    onSelect: (id: string) => void;
}) {
    return (
        <div className="w-[272px] shrink-0 flex flex-col">
            {/* Column header */}
            <div
                className="flex items-center gap-2 mb-3 px-3 py-2.5 rounded-2xl border"
                style={{ background: `${status.color}10`, borderColor: `${status.color}25` }}
            >
                <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: status.color, boxShadow: `0 0 0 3px ${status.color}25` }}
                />
                <span className="text-sm font-semibold text-[var(--foreground)] flex-1">{status.label}</span>
                <span
                    className="text-xs font-bold px-2 py-0.5 rounded-full"
                    style={{ color: status.color, backgroundColor: `${status.color}20` }}
                >
                    {apps.length}
                </span>
            </div>
            <div className="space-y-2.5 flex-1">
                <AnimatePresence>
                    {apps.map((app) => (
                        <KanbanCard key={app.id} app={app} onEdit={onEdit} onSelect={onSelect} />
                    ))}
                </AnimatePresence>
                {apps.length === 0 && (
                    <div className="h-24 rounded-2xl border-2 border-dashed border-[var(--border)] flex flex-col items-center justify-center gap-1">
                        <Briefcase className="w-4 h-4 text-[var(--foreground-subtle)]" />
                        <span className="text-xs text-[var(--foreground-subtle)]">No applications</span>
                    </div>
                )}
            </div>
        </div>
    );
}

// ─── Main Applications Page ───────────────────────────────────────────────────
export default function ApplicationsPage() {
    const { state, filteredApplications, dispatch } = useApp();
    const [addOpen, setAddOpen] = useState(false);
    const [editTarget, setEditTarget] = useState<Application | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Application | null>(null);
    const [detailId, setDetailId] = useState<string | null>(null);

    const view = state.view;

    function handleArchive(id: string) {
        dispatch({ type: "ARCHIVE_APPLICATION", payload: id });
        toast.success("Application archived");
    }

    function handleDelete() {
        if (!deleteTarget) return;
        dispatch({ type: "DELETE_APPLICATION", payload: deleteTarget.id });
        toast.success(`Deleted ${deleteTarget.companyName}`);
        setDeleteTarget(null);
    }

    return (
        <div className="space-y-5">
            {/* Gradient banner header */}
            <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl p-5"
                style={{ background: "linear-gradient(135deg, #1E1B4B 0%, #312E81 50%, #4C1D95 100%)" }}
            >
                <div className="absolute inset-0 dot-pattern opacity-25" />
                <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-10">
                    <Briefcase className="w-16 h-16 text-white" />
                </div>
                <div className="relative z-10 flex items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-1">
                            <Sparkles className="w-3.5 h-3.5 text-violet-300" />
                            <span className="text-xs font-semibold text-violet-300 uppercase tracking-wider">Applications</span>
                        </div>
                        <h2 className="text-xl font-extrabold text-white">{filteredApplications.length} applications</h2>
                        <p className="text-white/55 text-xs mt-0.5">
                            {state.filters.status !== "all"
                                ? `Filtered · ${APPLICATION_STATUSES.find(s => s.value === state.filters.status)?.label}`
                                : "All active pipelines tracked"}
                        </p>
                    </div>
                    <Button onClick={() => setAddOpen(true)} className="gap-2 shrink-0 bg-white/15 hover:bg-white/25 text-white border border-white/20 backdrop-blur-sm">
                        <Plus className="w-4 h-4" />
                        Add Application
                    </Button>
                </div>
            </motion.div>

            {/* Toolbar */}
            <div className="flex flex-col sm:flex-row gap-2.5">
                {/* Search */}
                <div className="flex-1">
                    <Input
                        placeholder="Search company, role, or tag…"
                        icon={<Filter className="w-3.5 h-3.5" />}
                        value={state.filters.search}
                        onChange={(e) => dispatch({ type: "SET_FILTERS", payload: { search: e.target.value } })}
                    />
                </div>

                {/* Status filter */}
                <div className="w-44">
                    <Select
                        value={state.filters.status}
                        onValueChange={(v) =>
                            dispatch({ type: "SET_FILTERS", payload: { status: v as ApplicationStatus | "all" } })
                        }
                    >
                        <SelectTrigger>
                            <SelectValue placeholder="All statuses" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Statuses</SelectItem>
                            {APPLICATION_STATUSES.map((s) => (
                                <SelectItem key={s.value} value={s.value}>
                                    {s.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                {/* View toggle */}
                <div className="flex border border-[var(--border)] rounded-xl overflow-hidden bg-[var(--surface)]">
                    <button
                        onClick={() => dispatch({ type: "SET_VIEW", payload: "table" })}
                        className={cn(
                            "flex items-center gap-1.5 px-3.5 h-9 text-sm font-medium transition-all duration-150",
                            view === "table"
                                ? "bg-[var(--accent)] text-white shadow-sm"
                                : "text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
                        )}
                    >
                        <List className="w-4 h-4" />
                        <span className="hidden sm:block">Table</span>
                    </button>
                    <button
                        onClick={() => dispatch({ type: "SET_VIEW", payload: "kanban" })}
                        className={cn(
                            "flex items-center gap-1.5 px-3.5 h-9 text-sm font-medium transition-all duration-150",
                            view === "kanban"
                                ? "bg-[var(--accent)] text-white shadow-sm"
                                : "text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
                        )}
                    >
                        <LayoutGrid className="w-4 h-4" />
                        <span className="hidden sm:block">Kanban</span>
                    </button>
                </div>
            </div>

            {/* TABLE VIEW */}
            {view === "table" && (
                <div className="rounded-2xl border border-[var(--border)] overflow-hidden bg-[var(--surface)] shadow-[var(--shadow-sm)]">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-[var(--border)] bg-[var(--surface-secondary)]/60">
                                    <th className="text-left py-3 px-4 text-[10px] font-bold text-[var(--foreground-muted)] uppercase tracking-widest">
                                        Company
                                    </th>
                                    <th className="text-left py-3 px-4 text-[10px] font-bold text-[var(--foreground-muted)] uppercase tracking-widest hidden md:table-cell">
                                        Location
                                    </th>
                                    <th className="text-left py-3 px-4 text-[10px] font-bold text-[var(--foreground-muted)] uppercase tracking-widest">
                                        Status
                                    </th>
                                    <th className="text-left py-3 px-4 text-[10px] font-bold text-[var(--foreground-muted)] uppercase tracking-widest hidden lg:table-cell">
                                        Applied
                                    </th>
                                    <th className="text-left py-3 px-4 text-[10px] font-bold text-[var(--foreground-muted)] uppercase tracking-widest hidden xl:table-cell">
                                        Salary
                                    </th>
                                    <th className="py-3 px-4" />
                                </tr>
                            </thead>
                            <tbody>
                                {filteredApplications.map((app, i) => (
                                    <TableRow
                                        key={app.id}
                                        app={app}
                                        delay={i * 0.03}
                                        onEdit={setEditTarget}
                                        onDelete={setDeleteTarget}
                                        onArchive={handleArchive}
                                        onSelect={setDetailId}
                                    />
                                ))}
                            </tbody>
                        </table>
                        {filteredApplications.length === 0 && (
                            <div className="py-20 text-center">
                                <div className="w-14 h-14 bg-gradient-to-br from-[var(--accent-light)] to-[var(--surface-secondary)] rounded-3xl flex items-center justify-center mx-auto mb-4 border border-[var(--border)]">
                                    <Briefcase className="w-6 h-6 text-[var(--accent)]" />
                                </div>
                                <p className="text-base font-semibold text-[var(--foreground)]">No applications found</p>
                                <p className="text-sm text-[var(--foreground-muted)] mt-1.5 max-w-xs mx-auto">Try adjusting your filters or add your first application to get started.</p>
                                <Button className="mt-5 gap-2" onClick={() => setAddOpen(true)}>
                                    <Plus className="w-4 h-4" />
                                    Add Application
                                </Button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* KANBAN VIEW */}
            {view === "kanban" && (
                <div className="overflow-x-auto pb-4">
                    <div className="flex gap-4 min-w-max">
                        {APPLICATION_STATUSES.map((status) => (
                            <KanbanColumn
                                key={status.value}
                                status={status}
                                apps={filteredApplications.filter((a) => a.status === status.value)}
                                onEdit={setEditTarget}
                                onSelect={setDetailId}
                            />
                        ))}
                    </div>
                </div>
            )}

            {/* Modals */}
            <AddApplicationModal open={addOpen} onClose={() => setAddOpen(false)} />
            <EditApplicationModal
                open={!!editTarget}
                application={editTarget}
                onClose={() => setEditTarget(null)}
            />
            <DeleteConfirmDialog
                open={!!deleteTarget}
                name={deleteTarget ? `${deleteTarget.companyName} — ${deleteTarget.roleTitle}` : ""}
                onConfirm={handleDelete}
                onClose={() => setDeleteTarget(null)}
            />

            {/* Detail panel */}
            <ApplicationDetailPanel
                applicationId={detailId}
                onClose={() => setDetailId(null)}
                onEdit={(app) => setEditTarget(app)}
            />
        </div>
    );
}
