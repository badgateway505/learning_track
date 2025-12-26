"use client";

import React, { createContext, useContext, useEffect, ReactNode } from "react";
import { useLocalStorage } from "@/hooks/use-local-storage";

// --- Types ---

export type DailyBlock = "warmup" | "theory" | "build" | "reflection";

export interface DailyState {
    date: string; // ISO date string YYYY-MM-DD
    blocksCompleted: DailyBlock[];
    activeBlock: DailyBlock | null; // Which block is being viewed
    runningTimerBlock: DailyBlock | null; // Which block has a running timer
    secondsRemaining: number; // For the running timer
    isPaused: boolean;
    blockProgress: Record<DailyBlock, number>; // Elapsed seconds for each block
}

export interface UserProgress {
    currentPhaseId: string;
    completedProjectIds: string[];
    streak: number;
    lastLoginDate: string | null;
    history: Record<string, DailyBlock[]>; // date -> completed blocks
}

interface CurriculumContextType {
    progress: UserProgress;
    dailyState: DailyState;

    // Actions
    setActiveBlock: (block: DailyBlock) => void; // Just switch view, don't start timer
    startTimer: (block: DailyBlock) => void; // Start/resume timer for a block
    stopTimer: () => void; // Stop the running timer
    completeBlock: (block: DailyBlock) => void;
    pauseTimer: () => void;
    resumeTimer: () => void;
    resetDaily: () => void;
    markProjectComplete: (projectId: string) => void;
    setPhase: (phaseId: string) => void;
    updateTimer: (seconds: number) => void;
}

// --- Defaults ---

const DEFAULT_PROGRESS: UserProgress = {
    currentPhaseId: "phase-1",
    completedProjectIds: [],
    streak: 0,
    lastLoginDate: null,
    history: {},
};

// Returns today's date as YYYY-MM-DD
const getToday = () => new Date().toISOString().split("T")[0];

const DEFAULT_DAILY: DailyState = {
    date: getToday(),
    blocksCompleted: [],
    activeBlock: null,
    runningTimerBlock: null,
    secondsRemaining: 0,
    isPaused: true,
    blockProgress: {
        warmup: 0,
        theory: 0,
        build: 0,
        reflection: 0,
    },
};

// --- Context ---

const CurriculumContext = createContext<CurriculumContextType | undefined>(undefined);

export function CurriculumProvider({ children }: { children: ReactNode }) {
    const [progress, setProgress] = useLocalStorage<UserProgress>("forge-progress", DEFAULT_PROGRESS);
    const [dailyState, setDailyState] = useLocalStorage<DailyState>("forge-daily", DEFAULT_DAILY);

    // Reset daily state if day changed
    React.useEffect(() => {
        const today = getToday();
        if (dailyState.date !== today) {
            setDailyState({
                ...DEFAULT_DAILY,
                date: today,
            });

            // Update usage stats
            if (progress.lastLoginDate !== today) {
                setProgress(prev => ({ ...prev, lastLoginDate: today }));
            }
        }
    }, [dailyState.date, setDailyState, progress.lastLoginDate, setProgress]);

    // Just switch the view without affecting timer
    const setActiveBlock = (block: DailyBlock) => {
        setDailyState(prev => ({
            ...prev,
            activeBlock: block,
        }));
    };

    // Start or resume timer for a specific block
    const startTimer = (block: DailyBlock) => {
        setDailyState(prev => {
            // Save progress of currently running timer before switching
            let updatedProgress = { ...prev.blockProgress };
            if (prev.runningTimerBlock && prev.runningTimerBlock !== block) {
                const totalDuration = getBlockDuration(prev.runningTimerBlock);
                const elapsed = totalDuration - prev.secondsRemaining;
                updatedProgress[prev.runningTimerBlock] = elapsed;
            }

            // Get duration for new block
            const duration = getBlockDuration(block);
            // Restore previous progress
            const elapsed = updatedProgress[block] || 0;
            const remaining = Math.max(0, duration - elapsed);

            return {
                ...prev,
                runningTimerBlock: block,
                secondsRemaining: remaining,
                isPaused: false,
                blockProgress: updatedProgress,
            };
        });
    };

    // Stop the running timer
    const stopTimer = () => {
        setDailyState(prev => {
            // Save progress before stopping
            let updatedProgress = { ...prev.blockProgress };
            if (prev.runningTimerBlock) {
                const totalDuration = getBlockDuration(prev.runningTimerBlock);
                const elapsed = totalDuration - prev.secondsRemaining;
                updatedProgress[prev.runningTimerBlock] = elapsed;
            }

            return {
                ...prev,
                runningTimerBlock: null,
                secondsRemaining: 0,
                isPaused: true,
                blockProgress: updatedProgress,
            };
        });
    };

    const getBlockDuration = (block: DailyBlock): number => {
        switch (block) {
            case "warmup": return 20 * 60;
            case "theory": return 60 * 60;
            case "build": return 80 * 60;
            case "reflection": return 20 * 60;
            default: return 0;
        }
    };

    const completeBlock = (block: DailyBlock) => {
        setDailyState(prev => {
            const newBlocks = prev.blocksCompleted.includes(block)
                ? prev.blocksCompleted
                : [...prev.blocksCompleted, block];

            return {
                ...prev,
                runningTimerBlock: null,
                secondsRemaining: 0,
                isPaused: true,
                blocksCompleted: newBlocks
            };
        });

        // Update history
        setProgress(prev => ({
            ...prev,
            history: {
                ...prev.history,
                [dailyState.date]: [...(prev.history[dailyState.date] || []), block] // This is a bit loose (could duplicate if re-running), but fine for MVP
            }
        }));
    };

    const pauseTimer = () => {
        setDailyState(prev => ({ ...prev, isPaused: true }));
    };

    const resumeTimer = () => {
        setDailyState(prev => ({ ...prev, isPaused: false }));
    };

    const updateTimer = (seconds: number) => {
        setDailyState(prev => ({ ...prev, secondsRemaining: seconds }));
    };

    const resetDaily = () => {
        setDailyState({ ...DEFAULT_DAILY, date: getToday() });
    };

    const markProjectComplete = (projectId: string) => {
        setProgress(prev => ({
            ...prev,
            completedProjectIds: prev.completedProjectIds.includes(projectId)
                ? prev.completedProjectIds
                : [...prev.completedProjectIds, projectId]
        }));
    };

    const setPhase = (phaseId: string) => {
        setProgress(prev => ({ ...prev, currentPhaseId: phaseId }));
    };

    // Timer Effect - runs the countdown
    React.useEffect(() => {
        let interval: NodeJS.Timeout;
        if (!dailyState.isPaused && dailyState.runningTimerBlock && dailyState.secondsRemaining > 0) {
            interval = setInterval(() => {
                updateTimer(dailyState.secondsRemaining - 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [dailyState.isPaused, dailyState.runningTimerBlock, dailyState.secondsRemaining, updateTimer]);

    return (
        <CurriculumContext.Provider value={{
            progress,
            dailyState,
            setActiveBlock,
            startTimer,
            stopTimer,
            completeBlock,
            pauseTimer,
            resumeTimer,
            resetDaily,
            markProjectComplete,
            setPhase,
            updateTimer
        }}>
            {children}
        </CurriculumContext.Provider>
    );
}

export function useCurriculum() {
    const context = useContext(CurriculumContext);
    if (context === undefined) {
        throw new Error("useCurriculum must be used within a CurriculumProvider");
    }
    return context;
}
