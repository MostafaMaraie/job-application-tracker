"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
    LayoutDashboard,
    Briefcase,
    BarChart3,
    Calendar,
    Settings,
    ChevronLeft,
    ChevronRight,
    Sparkles,
    Plus,
} from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { useApp } from "@/lib/store";
import { Button } from "@/components/ui/button";

const navItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/applications", label: "Applications", icon: Briefcase },
    { href: "/analytics", label: "Analytics", icon: BarChart3 },
    { href: "/calendar", label: "Calendar", icon: Calendar },
    { href: "/settings", label: "Settings", icon: Settings },
];

interface SidebarProps {
    onAddClick?: () => void;
}

export function Sidebar({ onAddClick }: SidebarProps) {
    const pathname = usePathname();
    const { state, dispatch } = useApp();
    const { sidebarOpen } = state;

    return (
        <motion.aside
            animate={{ width: sidebarOpen ? 240 : 68 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className="hidden md:flex flex-col h-screen sticky top-0 border-r border-[var(--border)] bg-[var(--surface)] z-30 overflow-hidden shrink-0"
        >
            {/* Logo */}
            <div className="flex items-center h-16 px-4 border-b border-[var(--border)] shrink-0">
                <Link href="/dashboard" className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shrink-0 shadow-sm">
                        <Sparkles className="w-4 h-4 text-white" />
                    </div>
                    <AnimatePresence>
                        {sidebarOpen && (
                            <motion.span
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -8 }}
                                transition={{ duration: 0.15 }}
                                className="text-base font-bold text-[var(--foreground)] whitespace-nowrap"
                            >
                                Trackr
                            </motion.span>
                        )}
                    </AnimatePresence>
                </Link>
            </div>

            {/* Add application button */}
            <div className="px-3 py-4 shrink-0">
                {sidebarOpen ? (
                    <Button onClick={onAddClick} className="w-full gap-2 glow-accent" size="default">
                        <Plus className="w-4 h-4" />
                        Add Application
                    </Button>
                ) : (
                    <Button onClick={onAddClick} size="icon" className="w-full">
                        <Plus className="w-4 h-4" />
                    </Button>
                )}
            </div>

            {/* Nav items */}
            <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto">
                {navItems.map(({ href, label, icon: Icon }) => {
                    const active = pathname === href || (href !== "/" && pathname.startsWith(href));
                    return (
                        <Link key={href} href={href}>
                            <div
                                className={cn(
                                    "relative flex items-center gap-3 h-10 px-3 rounded-xl text-sm font-medium transition-all duration-150 cursor-pointer",
                                    active
                                        ? "bg-[var(--accent-light)] text-[var(--accent)]"
                                        : "text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)]"
                                )}
                            >
                                {active && (
                                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-5 bg-[var(--accent)] rounded-r-full" />
                                )}
                                <Icon className={cn("w-4 h-4 shrink-0", active && "text-[var(--accent)]")} />
                                <AnimatePresence>
                                    {sidebarOpen && (
                                        <motion.span
                                            initial={{ opacity: 0, x: -8 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -8 }}
                                            transition={{ duration: 0.15 }}
                                            className="whitespace-nowrap"
                                        >
                                            {label}
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </div>
                        </Link>
                    );
                })}
            </nav>

            {/* User profile */}
            <div className="px-3 pb-3 pt-2 border-t border-[var(--border)] mt-2 shrink-0">
                <Link href="/settings">
                    <div className={cn(
                        "flex items-center gap-3 px-2 py-2.5 rounded-xl hover:bg-[var(--surface-secondary)] transition-colors cursor-pointer",
                        !sidebarOpen && "justify-center"
                    )}>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                            {getInitials(state.user.name)}
                        </div>
                        <AnimatePresence>
                            {sidebarOpen && (
                                <motion.div
                                    initial={{ opacity: 0, x: -8 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -8 }}
                                    transition={{ duration: 0.15 }}
                                    className="min-w-0"
                                >
                                    <p className="text-xs font-semibold text-[var(--foreground)] truncate leading-tight">{state.user.name}</p>
                                    <p className="text-[10px] text-[var(--foreground-muted)] truncate leading-tight mt-0.5">{state.user.email}</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </Link>
            </div>

            {/* Collapse toggle */}
            <div className="px-3 pb-4 shrink-0">
                <button
                    onClick={() => dispatch({ type: "TOGGLE_SIDEBAR" })}
                    className="flex items-center gap-3 h-9 px-3 w-full rounded-xl text-xs text-[var(--foreground-subtle)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)] transition-all"
                >
                    {sidebarOpen ? (
                        <ChevronLeft className="w-4 h-4 shrink-0" />
                    ) : (
                        <ChevronRight className="w-4 h-4 shrink-0" />
                    )}
                    <AnimatePresence>
                        {sidebarOpen && (
                            <motion.span
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -8 }}
                                transition={{ duration: 0.15 }}
                                className="whitespace-nowrap"
                            >
                                Collapse sidebar
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </div>
        </motion.aside>
    );
}


