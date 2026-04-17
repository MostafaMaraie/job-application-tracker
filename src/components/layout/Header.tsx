"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Bell, Menu, X, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn, getInitials } from "@/lib/utils";
import { useApp } from "@/lib/store";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const navItems = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/applications", label: "Applications" },
    { href: "/analytics", label: "Analytics" },
    { href: "/calendar", label: "Calendar" },
    { href: "/settings", label: "Settings" },
];

interface HeaderProps {
    title?: string;
    onAddClick?: () => void;
}

export function Header({ title, onAddClick }: HeaderProps) {
    const pathname = usePathname();
    const { state, dispatch } = useApp();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const searchRef = useRef<HTMLInputElement>(null);

    const pageTitle =
        title ?? navItems.find((n) => pathname.startsWith(n.href))?.label ?? "Trackr";

    // âŒ˜K / Ctrl+K focuses search
    useEffect(() => {
        function handler(e: KeyboardEvent) {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                searchRef.current?.focus();
            }
        }
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, []);

    return (
        <>
            <header className="sticky top-0 z-20 h-16 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-md flex items-center px-4 md:px-6 gap-4">
                {/* Mobile menu trigger */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden shrink-0"
                    onClick={() => setMobileMenuOpen((o) => !o)}
                    aria-label="Toggle menu"
                >
                    {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </Button>

                {/* Page title */}
                <div className="hidden md:block shrink-0">
                    <h1 className="text-lg font-semibold text-[var(--foreground)]">{pageTitle}</h1>
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Search with âŒ˜K hint */}
                <div className="hidden sm:flex items-center w-64 relative">
                    <Input
                        ref={searchRef}
                        placeholder="Search applicationsâ€¦"
                        icon={<Search className="w-3.5 h-3.5" />}
                        value={state.filters.search}
                        onChange={(e) => dispatch({ type: "SET_FILTERS", payload: { search: e.target.value } })}
                        className="h-8 text-xs pr-14"
                    />
                    {!state.filters.search && (
                        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-0.5 text-[10px] text-[var(--foreground-subtle)] pointer-events-none">
                            <kbd className="px-1 py-0.5 rounded bg-[var(--surface-secondary)] border border-[var(--border)] font-mono">âŒ˜</kbd>
                            <kbd className="px-1 py-0.5 rounded bg-[var(--surface-secondary)] border border-[var(--border)] font-mono">K</kbd>
                        </span>
                    )}
                </div>

                {/* Notifications */}
                <Button variant="ghost" size="icon" aria-label="Notifications" className="relative shrink-0">
                    <Bell className="w-4 h-4" />
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[var(--surface)]"
                    />
                </Button>

                {/* Avatar */}
                <Link href="/settings" className="shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer hover:ring-2 hover:ring-[var(--accent)] hover:ring-offset-2 hover:ring-offset-[var(--surface)] transition-all duration-200">
                        {getInitials(state.user.name)}
                    </div>
                </Link>
            </header>

            {/* Mobile nav overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/40 z-40 md:hidden"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <motion.nav
                            initial={{ x: -280 }}
                            animate={{ x: 0 }}
                            exit={{ x: -280 }}
                            transition={{ type: "spring", damping: 28, stiffness: 300 }}
                            className="fixed left-0 top-0 bottom-0 w-64 bg-[var(--surface)] border-r border-[var(--border)] z-50 md:hidden p-4 flex flex-col"
                        >
                            <div className="flex items-center gap-3 mb-6 mt-2">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-sm">
                                    <Sparkles className="w-4 h-4 text-white" />
                                </div>
                                <span className="text-base font-bold text-[var(--foreground)]">Trackr</span>
                            </div>

                            {/* Mobile search */}
                            <div className="mb-4">
                                <Input
                                    placeholder="Searchâ€¦"
                                    icon={<Search className="w-3.5 h-3.5" />}
                                    value={state.filters.search}
                                    onChange={(e) => dispatch({ type: "SET_FILTERS", payload: { search: e.target.value } })}
                                    className="h-9 text-sm"
                                />
                            </div>

                            <div className="space-y-1 flex-1">
                                {navItems.map(({ href, label }) => {
                                    const active = pathname === href || pathname.startsWith(href);
                                    return (
                                        <Link key={href} href={href} onClick={() => setMobileMenuOpen(false)}>
                                            <div
                                                className={cn(
                                                    "flex items-center h-10 px-3 rounded-xl text-sm font-medium transition-colors",
                                                    active
                                                        ? "bg-[var(--accent-light)] text-[var(--accent)]"
                                                        : "text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)]"
                                                )}
                                            >
                                                {label}
                                            </div>
                                        </Link>
                                    );
                                })}
                            </div>

                            {/* Mobile user profile */}
                            <div className="pt-4 border-t border-[var(--border)] mt-4">
                                <div className="flex items-center gap-3 px-2">
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
                                        {getInitials(state.user.name)}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-sm font-semibold text-[var(--foreground)] truncate">{state.user.name}</p>
                                        <p className="text-xs text-[var(--foreground-muted)] truncate">{state.user.email}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.nav>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
