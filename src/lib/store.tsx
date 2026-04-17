"use client";

import React, { createContext, useContext, useReducer, useCallback } from "react";
import { Application, ApplicationFilters, ApplicationSort, UserProfile } from "@/lib/types";
import { mockApplications, mockUser } from "@/lib/data/mock-data";
import { generateId } from "@/lib/utils";
import { format } from "date-fns";

// ─── State ────────────────────────────────────────────────────────────────────
interface AppState {
    applications: Application[];
    filters: ApplicationFilters;
    sort: ApplicationSort;
    user: UserProfile;
    view: "table" | "kanban";
    sidebarOpen: boolean;
    theme: "light" | "dark" | "system";
    selectedApplicationId: string | null;
}

const defaultFilters: ApplicationFilters = {
    search: "",
    status: "all",
    priority: "all",
    jobType: "all",
    source: "",
};

const initialState: AppState = {
    applications: mockApplications,
    filters: defaultFilters,
    sort: { field: "applicationDate", direction: "desc" },
    user: mockUser,
    view: "table",
    sidebarOpen: true,
    theme: "light",
    selectedApplicationId: null,
};

// ─── Actions ──────────────────────────────────────────────────────────────────
type Action =
    | { type: "ADD_APPLICATION"; payload: Omit<Application, "id" | "createdAt" | "updatedAt" | "activityLog" | "interviews" | "archived"> }
    | { type: "UPDATE_APPLICATION"; payload: { id: string; updates: Partial<Application> } }
    | { type: "DELETE_APPLICATION"; payload: string }
    | { type: "ARCHIVE_APPLICATION"; payload: string }
    | { type: "SET_FILTERS"; payload: Partial<ApplicationFilters> }
    | { type: "RESET_FILTERS" }
    | { type: "SET_SORT"; payload: ApplicationSort }
    | { type: "SET_VIEW"; payload: "table" | "kanban" }
    | { type: "TOGGLE_SIDEBAR" }
    | { type: "SET_SIDEBAR"; payload: boolean }
    | { type: "SET_THEME"; payload: "light" | "dark" | "system" }
    | { type: "SELECT_APPLICATION"; payload: string | null }
    | { type: "UPDATE_USER"; payload: Partial<UserProfile> };

function reducer(state: AppState, action: Action): AppState {
    const now = format(new Date(), "yyyy-MM-dd");

    switch (action.type) {
        case "ADD_APPLICATION": {
            const newApp: Application = {
                ...action.payload,
                id: `app_${generateId()}`,
                interviews: [],
                activityLog: [
                    {
                        id: `act_${generateId()}`,
                        type: "created",
                        description: "Application created",
                        timestamp: now,
                    },
                    {
                        id: `act_${generateId()}`,
                        type: "status_change",
                        description: `Status set to ${action.payload.status}`,
                        timestamp: now,
                    },
                ],
                archived: false,
                createdAt: now,
                updatedAt: now,
            };
            return { ...state, applications: [newApp, ...state.applications] };
        }

        case "UPDATE_APPLICATION": {
            return {
                ...state,
                applications: state.applications.map((app) =>
                    app.id === action.payload.id
                        ? {
                            ...app,
                            ...action.payload.updates,
                            updatedAt: now,
                            activityLog: action.payload.updates.status && action.payload.updates.status !== app.status
                                ? [
                                    ...app.activityLog,
                                    {
                                        id: `act_${generateId()}`,
                                        type: "status_change" as const,
                                        description: `Status changed to ${action.payload.updates.status}`,
                                        timestamp: now,
                                    },
                                ]
                                : app.activityLog,
                        }
                        : app
                ),
            };
        }

        case "DELETE_APPLICATION":
            return {
                ...state,
                applications: state.applications.filter((a) => a.id !== action.payload),
                selectedApplicationId:
                    state.selectedApplicationId === action.payload ? null : state.selectedApplicationId,
            };

        case "ARCHIVE_APPLICATION":
            return {
                ...state,
                applications: state.applications.map((a) =>
                    a.id === action.payload ? { ...a, archived: true, updatedAt: now } : a
                ),
            };

        case "SET_FILTERS":
            return { ...state, filters: { ...state.filters, ...action.payload } };

        case "RESET_FILTERS":
            return { ...state, filters: defaultFilters };

        case "SET_SORT":
            return { ...state, sort: action.payload };

        case "SET_VIEW":
            return { ...state, view: action.payload };

        case "TOGGLE_SIDEBAR":
            return { ...state, sidebarOpen: !state.sidebarOpen };

        case "SET_SIDEBAR":
            return { ...state, sidebarOpen: action.payload };

        case "SET_THEME":
            return { ...state, theme: action.payload };

        case "SELECT_APPLICATION":
            return { ...state, selectedApplicationId: action.payload };

        case "UPDATE_USER":
            return { ...state, user: { ...state.user, ...action.payload } };

        default:
            return state;
    }
}

// ─── Context ──────────────────────────────────────────────────────────────────
interface AppContextValue {
    state: AppState;
    dispatch: React.Dispatch<Action>;
    filteredApplications: Application[];
    stats: {
        total: number;
        interviews: number;
        offers: number;
        rejected: number;
        responseRate: number;
        interviewRate: number;
        offerRate: number;
    };
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    // Derived: filtered + sorted applications
    const filteredApplications = React.useMemo(() => {
        let apps = state.applications.filter((a) => !a.archived);

        const { search, status, priority, jobType, source } = state.filters;

        if (search) {
            const q = search.toLowerCase();
            apps = apps.filter(
                (a) =>
                    a.companyName.toLowerCase().includes(q) ||
                    a.roleTitle.toLowerCase().includes(q) ||
                    a.location.toLowerCase().includes(q) ||
                    a.tags.some((t) => t.toLowerCase().includes(q))
            );
        }
        if (status !== "all") apps = apps.filter((a) => a.status === status);
        if (priority !== "all") apps = apps.filter((a) => a.priority === priority);
        if (jobType !== "all") apps = apps.filter((a) => a.jobType === jobType);
        if (source) apps = apps.filter((a) => a.source === source);

        // Sort
        const { field, direction } = state.sort;
        apps = [...apps].sort((a, b) => {
            let av: string = "";
            let bv: string = "";
            if (field === "applicationDate") { av = a.applicationDate; bv = b.applicationDate; }
            else if (field === "companyName") { av = a.companyName; bv = b.companyName; }
            else if (field === "roleTitle") { av = a.roleTitle; bv = b.roleTitle; }
            else if (field === "status") { av = a.status; bv = b.status; }
            else if (field === "priority") {
                const order = ["urgent", "high", "medium", "low"];
                av = String(order.indexOf(a.priority));
                bv = String(order.indexOf(b.priority));
            }
            const cmp = av < bv ? -1 : av > bv ? 1 : 0;
            return direction === "asc" ? cmp : -cmp;
        });

        return apps;
    }, [state.applications, state.filters, state.sort]);

    // Derived: stats
    const stats = React.useMemo(() => {
        const active = state.applications.filter((a) => !a.archived);
        const total = active.length;
        const interviews = active.filter((a) =>
            ["interview", "final_interview", "oa"].includes(a.status)
        ).length;
        const offers = active.filter((a) => a.status === "offer").length;
        const rejected = active.filter((a) => a.status === "rejected").length;
        const applied = active.filter((a) => a.status !== "wishlist").length;
        const responseRate = applied > 0 ? Math.round((interviews / applied) * 100) : 0;
        const interviewRate = applied > 0 ? Math.round(((interviews + offers) / applied) * 100) : 0;
        const offerRate = applied > 0 ? Math.round((offers / applied) * 100) : 0;
        return { total, interviews, offers, rejected, responseRate, interviewRate, offerRate };
    }, [state.applications]);

    const value = React.useMemo(
        () => ({ state, dispatch, filteredApplications, stats }),
        [state, filteredApplications, stats]
    );

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
    const ctx = useContext(AppContext);
    if (!ctx) throw new Error("useApp must be used within AppProvider");
    return ctx;
}

// Convenience hooks
export function useApplications() {
    const { filteredApplications } = useApp();
    return filteredApplications;
}

export function useApplicationById(id: string) {
    const { state } = useApp();
    return state.applications.find((a) => a.id === id);
}
