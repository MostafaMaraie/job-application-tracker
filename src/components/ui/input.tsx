"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
    iconPos?: "left" | "right";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, icon, iconPos = "left", ...props }, ref) => {
        if (icon) {
            return (
                <div className="relative flex items-center">
                    {iconPos === "left" && (
                        <span className="absolute left-3 text-[var(--foreground-subtle)] pointer-events-none flex items-center">
                            {icon}
                        </span>
                    )}
                    <input
                        type={type}
                        className={cn(
                            "flex h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50",
                            iconPos === "left" ? "pl-9 pr-3" : "pl-3 pr-9",
                            className
                        )}
                        ref={ref}
                        {...props}
                    />
                    {iconPos === "right" && (
                        <span className="absolute right-3 text-[var(--foreground-subtle)] pointer-events-none flex items-center">
                            {icon}
                        </span>
                    )}
                </div>
            );
        }

        return (
            <input
                type={type}
                className={cn(
                    "flex h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--foreground)] placeholder:text-[var(--foreground-subtle)] transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50",
                    className
                )}
                ref={ref}
                {...props}
            />
        );
    }
);
Input.displayName = "Input";

export { Input };
