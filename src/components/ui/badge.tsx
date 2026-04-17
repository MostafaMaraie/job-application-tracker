"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";
import { ApplicationStatus, APPLICATION_STATUSES } from "@/lib/types";

const badgeVariants = cva(
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium transition-colors",
    {
        variants: {
            variant: {
                default: "border-transparent bg-[var(--accent)] text-white",
                secondary: "border-transparent bg-[var(--surface-secondary)] text-[var(--foreground-muted)]",
                outline: "border-[var(--border)] text-[var(--foreground-muted)]",
                success: "border-transparent bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
                warning: "border-transparent bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
                destructive: "border-transparent bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
            },
        },
        defaultVariants: { variant: "default" },
    }
);

export interface BadgeProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> { }

function Badge({ className, variant, ...props }: BadgeProps) {
    return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

// Status-specific badge
function StatusBadge({ status }: { status: ApplicationStatus }) {
    const config = APPLICATION_STATUSES.find((s) => s.value === status);
    if (!config) return null;
    return (
        <span
            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold border"
            style={{
                color: config.color,
                backgroundColor: config.bg,
                borderColor: `${config.color}30`,
            }}
        >
            <span
                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: config.color }}
            />
            {config.label}
        </span>
    );
}

export { Badge, StatusBadge, badgeVariants };
