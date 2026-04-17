"use client";

import React, { useState, useEffect } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { AddApplicationModal } from "@/components/applications/AddApplicationModal";
import { useApp } from "@/lib/store";

interface DashboardLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export function DashboardLayout({ children, title }: DashboardLayoutProps) {
    const [addModalOpen, setAddModalOpen] = useState(false);
    const { state } = useApp();

    // Apply dark mode class to <html> based on theme setting
    useEffect(() => {
        const root = document.documentElement;
        if (state.theme === "dark") {
            root.classList.add("dark");
        } else if (state.theme === "light") {
            root.classList.remove("dark");
        } else {
            // system: follow OS preference
            const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
            root.classList.toggle("dark", prefersDark);
        }
    }, [state.theme]);

    return (
        <div className="flex h-screen overflow-hidden bg-[var(--background)]">
            <Sidebar onAddClick={() => setAddModalOpen(true)} />
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                <Header title={title} onAddClick={() => setAddModalOpen(true)} />
                <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
                    {children}
                </main>
            </div>
            <AddApplicationModal
                open={addModalOpen}
                onClose={() => setAddModalOpen(false)}
            />
        </div>
    );
}
