"use client";

import React, { useEffect } from "react";
import { useCurriculum, DailyBlock } from "@/store/curriculum-context";
import { Play, Pause, CheckCircle, Terminal, BookOpen, Brain, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const BLOCKS: {
    id: DailyBlock;
    label: string;
    icon: React.ReactNode;
    durationLabel: string;
    step: number;
}[] = [
        { id: "warmup", label: "Warmup", icon: <Activity className="w-5 h-5" />, durationLabel: "20m", step: 1 },
        { id: "theory", label: "Theory", icon: <Brain className="w-5 h-5" />, durationLabel: "60m", step: 2 },
        { id: "build", label: "Build", icon: <Terminal className="w-5 h-5" />, durationLabel: "80m", step: 3 },
        { id: "reflection", label: "Reflection", icon: <BookOpen className="w-5 h-5" />, durationLabel: "20m", step: 4 },
    ];

export function DailyStepsSidebar() {
    const { dailyState, setActiveBlock, completeBlock, pauseTimer, resumeTimer, updateTimer } = useCurriculum();

    // Timer Effect
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (!dailyState.isPaused && dailyState.runningTimerBlock && dailyState.secondsRemaining > 0) {
            interval = setInterval(() => {
                updateTimer(dailyState.secondsRemaining - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [dailyState.isPaused, dailyState.runningTimerBlock, dailyState.secondsRemaining, updateTimer]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    return (
        <div className="space-y-3">
            {BLOCKS.map((block, index) => {
                const isCompleted = dailyState.blocksCompleted.includes(block.id);
                const isActive = dailyState.activeBlock === block.id;
                const hasRunningTimer = dailyState.runningTimerBlock === block.id;

                return (
                    <div key={block.id} className="relative">
                        {/* Connector Line */}
                        {index < BLOCKS.length - 1 && (
                            <div className="absolute left-5 top-12 w-0.5 h-6 bg-zinc-800" />
                        )}

                        <button
                            onClick={() => !isCompleted && setActiveBlock(block.id)}
                            disabled={isCompleted}
                            className={cn(
                                "w-full group relative flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300 text-left",
                                isActive
                                    ? "bg-white/10 border-white/20 shadow-lg ring-1 ring-white/20"
                                    : isCompleted
                                        ? "bg-zinc-900/20 border-white/5 opacity-50 cursor-not-allowed"
                                        : "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10"
                            )}
                        >
                            {/* Step Icon Circle */}
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors",
                                isCompleted
                                    ? "bg-emerald-500 text-black"
                                    : isActive
                                        ? "bg-white text-black"
                                        : "bg-zinc-800 text-zinc-500"
                            )}>
                                {isCompleted ? <CheckCircle className="w-5 h-5" /> : block.icon}
                            </div>

                            {/* Block Info */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between mb-1">
                                    <div className="font-semibold text-white">{block.label}</div>
                                    {!hasRunningTimer && <div className="text-xs text-zinc-500 font-medium">{block.durationLabel}</div>}
                                </div>

                                {/* Timer for block with running timer (shown even if not active) */}
                                {hasRunningTimer && (
                                    <div className="flex items-center gap-2 mt-2">
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                dailyState.isPaused ? resumeTimer() : pauseTimer();
                                            }}
                                            className="p-1.5 bg-white/10 rounded-lg hover:bg-white/20 transition-colors"
                                        >
                                            {dailyState.isPaused
                                                ? <Play className="w-3 h-3 fill-white text-white" />
                                                : <Pause className="w-3 h-3 fill-white text-white" />
                                            }
                                        </button>
                                        <div className={cn(
                                            "text-lg font-mono tabular-nums",
                                            dailyState.isPaused ? "text-amber-400" : "text-emerald-400"
                                        )}>
                                            {formatTime(dailyState.secondsRemaining)}
                                        </div>
                                        <button
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                completeBlock(block.id);
                                            }}
                                            className="ml-auto text-xs px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                                        >
                                            Complete
                                        </button>
                                    </div>
                                )}
                            </div>
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
