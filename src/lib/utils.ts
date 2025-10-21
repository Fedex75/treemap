import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import '@tanstack/table-core'; //or vue, svelte, solid, qwik, etc.
import type { RowData } from '@tanstack/table-core';

declare module '@tanstack/table-core' {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    interface ColumnMeta<TData extends RowData, TValue> {
        secureOnly?: boolean;
    }
}

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function log(message: string, level: 'INFO' | 'WARNING' | 'ERROR' = 'INFO') {
    const timestamp = new Date().toISOString();

    // Define color codes
    const colors = {
        INFO: '\x1b[36m',    // Cyan
        WARNING: '\x1b[33m', // Yellow
        ERROR: '\x1b[31m',   // Red
        RESET: '\x1b[0m'     // Reset color
    };

    const color = colors[level] || colors.INFO;

    console.log(
        `[${timestamp}] ${color}[${level}]${colors.RESET} ${message}`
    );
}

export function isElementFullyVisible(el: HTMLElement): boolean {
    const rect = el.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}
