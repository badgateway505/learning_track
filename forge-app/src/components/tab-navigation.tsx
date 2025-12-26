"use client";

import React from "react";
import { cn } from "@/lib/utils";

type Tab = "today" | "roadmap";

interface TabNavigationProps {
    activeTab: Tab;
    onTabChange: (tab: Tab) => void;
}

export function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
    return (
        <div className="border-b border-white/5 mb-8">
            <div className="flex gap-1">
                <button
                    onClick={() => onTabChange("today")}
                    className={cn(
                        "px-6 py-3 font-semibold text-sm transition-all duration-200 border-b-2 -mb-px",
                        activeTab === "today"
                            ? "text-white border-white"
                            : "text-zinc-500 border-transparent hover:text-zinc-300"
                    )}
                >
                    Today
                </button>
                <button
                    onClick={() => onTabChange("roadmap")}
                    className={cn(
                        "px-6 py-3 font-semibold text-sm transition-all duration-200 border-b-2 -mb-px",
                        activeTab === "roadmap"
                            ? "text-white border-white"
                            : "text-zinc-500 border-transparent hover:text-zinc-300"
                    )}
                >
                    Roadmap
                </button>
            </div>
        </div>
    );
}

export type { Tab };
