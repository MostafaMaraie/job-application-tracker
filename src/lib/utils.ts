import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { APPLICATION_STATUSES, ApplicationStatus, PRIORITIES, ApplicationPriority } from "@/lib/types";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function getStatusConfig(status: ApplicationStatus) {
    return APPLICATION_STATUSES.find((s) => s.value === status) ?? APPLICATION_STATUSES[0];
}

export function getPriorityConfig(priority: ApplicationPriority) {
    return PRIORITIES.find((p) => p.value === priority) ?? PRIORITIES[0];
}

export function formatDate(dateStr: string): string {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

export function formatDateShort(dateStr: string): string {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function daysAgo(dateStr: string): string {
    const date = new Date(dateStr + "T00:00:00");
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    if (diff < 7) return `${diff}d ago`;
    if (diff < 30) return `${Math.floor(diff / 7)}w ago`;
    if (diff < 365) return `${Math.floor(diff / 30)}mo ago`;
    return `${Math.floor(diff / 365)}y ago`;
}

export function daysFromNow(dateStr: string): string {
    const date = new Date(dateStr + "T00:00:00");
    const now = new Date();
    const diff = Math.floor((date.getTime() - now.getTime()) / 86400000);
    if (diff === 0) return "Today";
    if (diff === 1) return "Tomorrow";
    if (diff < 0) return `${Math.abs(diff)}d ago`;
    return `In ${diff}d`;
}

export function generateId(): string {
    return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function exportToCSV(data: Record<string, unknown>[], filename: string) {
    if (!data.length) return;
    const headers = Object.keys(data[0]);
    const rows = data.map((row) =>
        headers.map((h) => {
            const val = row[h];
            const str = Array.isArray(val) ? val.join("; ") : String(val ?? "");
            return `"${str.replace(/"/g, '""')}"`;
        }).join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
}

export function getInitials(name: string): string {
    return name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}
