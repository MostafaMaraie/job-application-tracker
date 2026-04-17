"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer select-none",
    {
        variants: {
            variant: {
                default:
                    "bg-[var(--accent)] text-white shadow-sm hover:bg-[var(--accent-hover)] hover:shadow-[0_4px_14px_rgba(124,58,237,0.35)] active:scale-[0.98]",
                destructive:
                    "bg-red-500 text-white shadow-sm hover:bg-red-600 active:scale-[0.98]",
                outline:
                    "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] shadow-sm hover:bg-[var(--surface-secondary)] hover:border-[var(--border-strong)] active:scale-[0.98]",
                secondary:
                    "bg-[var(--surface-secondary)] text-[var(--foreground)] shadow-sm hover:bg-[var(--border)] active:scale-[0.98]",
                ghost:
                    "text-[var(--foreground-muted)] hover:bg-[var(--surface-secondary)] hover:text-[var(--foreground)] active:scale-[0.98]",
                link:
                    "text-[var(--accent)] underline-offset-4 hover:underline p-0 h-auto",
            },
            size: {
                default: "h-9 px-4 py-2",
                sm: "h-8 rounded-lg px-3 text-xs",
                lg: "h-11 rounded-xl px-6 text-base",
                xl: "h-13 rounded-2xl px-8 text-base",
                icon: "h-9 w-9",
                "icon-sm": "h-7 w-7 rounded-lg",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> { }

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, ...props }, ref) => {
        return (
            <button
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button, buttonVariants };
