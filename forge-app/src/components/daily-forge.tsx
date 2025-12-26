"use client";

import React, { useEffect } from "react";
import { useCurriculum, DailyBlock } from "@/store/curriculum-context";
import { Play, Pause, CheckCircle, Terminal, BookOpen, Brain, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const BLOCKS: { id: DailyBlock; label: string; icon: React.ReactNode; durationLabel: string }[] = [
    { id: "warmup", label: "Warmup", icon: <Activity className="w-5 h-5" />, durationLabel: "20m" },
    { id: "theory", label: "Theory", icon: <Brain className="w-5 h-5" />, durationLabel: "60m" },
    { id: "build", label: "Build", icon: <Terminal className="w-5 h-5" />, durationLabel: "80m" },
    { id: "reflection", label: "Reflection", icon: <BookOpen className="w-5 h-5" />, durationLabel: "20m" },
];

export function DailyForge() {
    const { dailyState, startBlock, completeBlock, pauseTimer, resumeTimer, updateTimer } = useCurriculum();

    // Timer Effect
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (!dailyState.isPaused && dailyState.activeBlock && dailyState.secondsRemaining > 0) {
            interval = setInterval(() => {
                updateTimer(dailyState.secondsRemaining - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [dailyState.isPaused, dailyState.activeBlock, dailyState.secondsRemaining, updateTimer]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const getBlockDuration = (id: DailyBlock) => {
        switch (id) {
            case "warmup": return 20 * 60;
            case "theory": return 60 * 60;
            case "build": return 80 * 60;
            case "reflection": return 20 * 60;
            default: return 60;
        }
    };

    const totalDuration = dailyState.activeBlock ? getBlockDuration(dailyState.activeBlock) : 1;
    const progress = dailyState.activeBlock ? ((totalDuration - dailyState.secondsRemaining) / totalDuration) * 100 : 0;
    // We want it to "fill": start at 0 (empty) -> 100 (full).
    // Prompt: "circle is filled... clockwise... fills equally with a timer"
    // Usually timers *empty*, but prompt says *fill*. Okay.
    // We'll use stroke-dashoffset.

    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (progress / 100) * circumference;

    return (
        <>
            <div className="relative overflow-hidden bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl">
                {/* Dynamic Background Glow */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-3xl bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

                <div className="relative z-10 flex justify-between items-center mb-10">
                    <div>
                        <h2 className="text-3xl font-semibold text-white tracking-tight">Today's Focus</h2>
                        <p className="text-zinc-400 font-medium">
                            {dailyState.activeBlock
                                ? `Session Active: ${BLOCKS.find(b => b.id === dailyState.activeBlock)?.label}`
                                : "Select a module to begin"}
                        </p>
                    </div>
                    <div className="text-sm font-medium px-4 py-1.5 bg-white/5 rounded-full text-zinc-400 border border-white/5">
                        {new Date(dailyState.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative z-10">
                    {BLOCKS.map((block) => {
                        const isCompleted = dailyState.blocksCompleted.includes(block.id);
                        const isActive = dailyState.activeBlock === block.id;

                        return (
                            <button
                                key={block.id}
                                onClick={() => !isActive && !isCompleted && startBlock(block.id)}
                                disabled={isCompleted || !!dailyState.activeBlock}
                                className={cn(
                                    "group relative flex flex-col p-5 rounded-2xl border transition-all duration-500 ease-out text-left",
                                    isActive
                                        ? "bg-white/10 border-white/20 shadow-lg ring-1 ring-white/20"
                                        : isCompleted
                                            ? "bg-zinc-900/20 border-white/5 opacity-50 cursor-not-allowed"
                                            : !!dailyState.activeBlock // Dim others if one is active
                                                ? "bg-white/5 border-white/5 opacity-40 hover:opacity-100"
                                                : "bg-white/5 border-white/5 hover:bg-white/10 hover:scale-[1.01]"
                                )}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={cn(
                                        "p-2.5 rounded-xl transition-colors",
                                        isActive ? "bg-white text-black" : "bg-black/20 text-white"
                                    )}>
                                        {block.icon}
                                    </div>
                                    {isCompleted && <CheckCircle className="w-5 h-5 text-emerald-400" />}
                                </div>
                                <div className="mt-auto">
                                    <div className="font-semibold text-lg tracking-tight">{block.label}</div>
                                    <div className="text-sm text-zinc-500 font-medium">{block.durationLabel}</div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Floating Timer Widget (Top Right) */}
            {dailyState.activeBlock && (
                <div className="fixed top-6 right-6 z-50 animate-in fade-in slide-in-from-top-10 duration-500 flex items-center gap-4">

                    {/* Finish Button (Visible on hover of container or always? Let's keep it clean but accessible) */}
                    <button
                        onClick={() => completeBlock(dailyState.activeBlock!)}
                        className="bg-zinc-900/80 backdrop-blur text-zinc-400 hover:text-white px-4 py-2 rounded-full text-sm font-medium border border-white/10 hover:bg-zinc-800 transition-colors shadow-xl"
                    >
                        Finish Block
                    </button>

                    {/* The Circle Timer */}
                    <button
                        onClick={dailyState.isPaused ? resumeTimer : pauseTimer}
                        className="relative group w-20 h-20 flex items-center justify-center bg-zinc-950 rounded-full shadow-2xl ring-4 ring-black/20"
                    >
                        {/* Progress Ring */}
                        <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 52 52">
                            {/* Background Track */}
                            <circle
                                cx="26"
                                cy="26"
                                r={radius}
                                fill="none"
                                strokeWidth="4"
                                className="stroke-zinc-800"
                            />
                            {/* Filling Indicator */}
                            <circle
                                cx="26"
                                cy="26"
                                r={radius}
                                fill="none"
                                strokeWidth="4"
                                strokeLinecap="round"
                                className={cn(
                                    "transition-colors duration-300 ease-in-out",
                                    dailyState.isPaused ? "stroke-amber-400" : "stroke-emerald-500"
                                )}
                                style={{
                                    strokeDasharray: circumference,
                                    strokeDashoffset: strokeDashoffset,
                                    transition: "stroke-dashoffset 1s linear, stroke 0.3s ease" // Smooth fill 
                                }}
                            />
                        </svg>

                        {/* Digits / Hover Overlay */}
                        <div className="relative z-10 flex flex-col items-center justify-center">
                            <span className={cn(
                                "text-lg font-normal tabular-nums tracking-tighter transition-opacity duration-200",
                                "font-[family-name:var(--font-share-tech-mono)]",
                                "group-hover:opacity-30"
                            )}>
                                {formatTime(dailyState.secondsRemaining)}
                            </span>

                            {/* Pause Icon Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                {dailyState.isPaused ? <Play className="w-6 h-6 fill-white text-white" /> : <Pause className="w-6 h-6 fill-white text-white" />}
                            </div>
                        </div>
                    </button>
                </div>
            )}
        </>
    );
}
