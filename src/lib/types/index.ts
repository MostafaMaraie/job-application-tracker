// ─── Application Status ───────────────────────────────────────────────────────
export type ApplicationStatus =
    | "wishlist"
    | "applied"
    | "oa"
    | "interview"
    | "final_interview"
    | "offer"
    | "rejected"
    | "ghosted";

export const APPLICATION_STATUSES: { value: ApplicationStatus; label: string; color: string; bg: string }[] = [
    { value: "wishlist", label: "Wishlist", color: "#94A3B8", bg: "#F8FAFC" },
    { value: "applied", label: "Applied", color: "#3B82F6", bg: "#EFF6FF" },
    { value: "oa", label: "OA/Assessment", color: "#8B5CF6", bg: "#F5F3FF" },
    { value: "interview", label: "Interview", color: "#F59E0B", bg: "#FFFBEB" },
    { value: "final_interview", label: "Final Interview", color: "#F97316", bg: "#FFF7ED" },
    { value: "offer", label: "Offer", color: "#10B981", bg: "#ECFDF5" },
    { value: "rejected", label: "Rejected", color: "#EF4444", bg: "#FEF2F2" },
    { value: "ghosted", label: "Ghosted", color: "#6B7280", bg: "#F9FAFB" },
];

// ─── Application Priority ─────────────────────────────────────────────────────
export type ApplicationPriority = "low" | "medium" | "high" | "urgent";

export const PRIORITIES: { value: ApplicationPriority; label: string; color: string }[] = [
    { value: "low", label: "Low", color: "#94A3B8" },
    { value: "medium", label: "Medium", color: "#F59E0B" },
    { value: "high", label: "High", color: "#F97316" },
    { value: "urgent", label: "Urgent", color: "#EF4444" },
];

// ─── Job Type ─────────────────────────────────────────────────────────────────
export type JobType = "full_time" | "part_time" | "internship" | "contract" | "freelance";

// ─── Interview ────────────────────────────────────────────────────────────────
export interface Interview {
    id: string;
    round: string;
    date: string;       // ISO date string
    type: "phone" | "video" | "onsite" | "technical" | "behavioral" | "final";
    notes?: string;
    completed: boolean;
}

// ─── Activity entry ───────────────────────────────────────────────────────────
export interface ActivityEntry {
    id: string;
    type: "status_change" | "note_added" | "interview_scheduled" | "document_added" | "created";
    description: string;
    timestamp: string;  // ISO
}

// ─── Core Application type ────────────────────────────────────────────────────
export interface Application {
    id: string;
    companyName: string;
    companyLogo?: string;
    roleTitle: string;
    location: string;
    remote: boolean;
    applicationDate: string;   // ISO date
    status: ApplicationStatus;
    jobLink?: string;
    salary?: string;
    contactName?: string;
    contactEmail?: string;
    notes?: string;
    tags: string[];
    resumeVersion?: string;
    coverLetter?: string;
    interviews: Interview[];
    priority: ApplicationPriority;
    source: string;
    jobType: JobType;
    activityLog: ActivityEntry[];
    archived: boolean;
    createdAt: string;
    updatedAt: string;
}

// ─── Dashboard stats ──────────────────────────────────────────────────────────
export interface DashboardStats {
    total: number;
    interviews: number;
    offers: number;
    rejected: number;
    responseRate: number;
    interviewRate: number;
    offerRate: number;
}

// ─── Filter/Sort ──────────────────────────────────────────────────────────────
export interface ApplicationFilters {
    search: string;
    status: ApplicationStatus | "all";
    priority: ApplicationPriority | "all";
    jobType: JobType | "all";
    source: string;
    dateFrom?: string;
    dateTo?: string;
}

export type SortField = "applicationDate" | "companyName" | "roleTitle" | "status" | "priority";
export type SortDirection = "asc" | "desc";

export interface ApplicationSort {
    field: SortField;
    direction: SortDirection;
}

// ─── User profile ─────────────────────────────────────────────────────────────
export interface UserProfile {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    headline?: string;
    location?: string;
    theme: "light" | "dark" | "system";
    emailNotifications: boolean;
    pushNotifications: boolean;
    weeklyDigest: boolean;
    createdAt: string;
}

// ─── Calendar event ───────────────────────────────────────────────────────────
export interface CalendarEvent {
    id: string;
    applicationId: string;
    companyName: string;
    roleTitle: string;
    type: "interview" | "followup" | "deadline" | "offer_deadline";
    date: string;    // ISO
    notes?: string;
}
