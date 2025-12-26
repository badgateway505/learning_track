"use client";

import React from "react";
import { useCurriculum, DailyBlock } from "@/store/curriculum-context";
import { CURRICULUM } from "@/data/curriculum";
import { ExternalLink, Github, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function DailyContent() {
    const { dailyState, progress, startTimer, stopTimer } = useCurriculum();
    const activeBlock = dailyState.activeBlock;
    const hasRunningTimer = dailyState.runningTimerBlock === activeBlock;

    // Get current phase data
    const currentPhase = CURRICULUM.find(p => p.id === progress.currentPhaseId);

    if (!activeBlock) {
        return (
            <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center space-y-4 max-w-md">
                    <div className="text-6xl mb-6">🎯</div>
                    <h3 className="text-2xl font-semibold text-white">Ready to Start</h3>
                    <p className="text-zinc-400">
                        Select a step from the sidebar to begin your focused work session.
                    </p>
                </div>
            </div>
        );
    }

    // Get block label for display
    const getBlockLabel = (block: DailyBlock) => {
        switch (block) {
            case "warmup": return "Warmup";
            case "theory": return "Theory";
            case "build": return "Build";
            case "reflection": return "Reflection";
            default: return "";
        }
    };

    return (
        <div className="space-y-8">
            {/* Header with Start/Stop Button */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => hasRunningTimer ? stopTimer() : startTimer(activeBlock)}
                    className={cn(
                        "px-6 py-3 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2",
                        hasRunningTimer
                            ? "bg-blue-500 hover:bg-blue-600 text-white"
                            : "bg-emerald-500 hover:bg-emerald-600 text-white"
                    )}
                >
                    {hasRunningTimer ? (
                        <>
                            <div className="w-3 h-3 bg-white rounded-sm" />
                            Stop
                        </>
                    ) : (
                        <>
                            <div className="w-0 h-0 border-l-[6px] border-l-white border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent" />
                            Start
                        </>
                    )}
                </button>
                <h2 className="text-3xl font-bold text-white">{getBlockLabel(activeBlock)}</h2>
            </div>

            {/* Content based on active block */}
            {activeBlock === "warmup" && <WarmupContent />}
            {activeBlock === "theory" && <TheoryContent phase={currentPhase} />}
            {activeBlock === "build" && <BuildContent phase={currentPhase} />}
            {activeBlock === "reflection" && <ReflectionContent />}
        </div>
    );
}

function WarmupContent() {
    return (
        <>
            <div>
                <p className="text-zinc-400 text-lg">
                    Review your Anki cards for 20 minutes. This is crucial for long-term retention.
                </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-4">
                <h3 className="text-lg font-semibold text-white">Instructions</h3>
                <ul className="space-y-3 text-zinc-300">
                    <li className="flex gap-3">
                        <span className="text-blue-400 shrink-0">→</span>
                        <span>Open your Anki deck focused on current learning topics</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-blue-400 shrink-0">→</span>
                        <span>Work through all cards due today without rushing</span>
                    </li>
                    <li className="flex gap-3">
                        <span className="text-blue-400 shrink-0">→</span>
                        <span>Be honest with your ratings - this builds real understanding</span>
                    </li>
                </ul>
            </div>

            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Quick Links</h4>
                <div className="flex flex-wrap gap-3">
                    <a
                        href="https://ankiweb.net/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-sm text-zinc-300 hover:text-white transition-colors"
                    >
                        <ExternalLink className="w-4 h-4" />
                        AnkiWeb
                    </a>
                    <a
                        href="https://www.youtube.com/watch?v=Z-zNHHpXoMM"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-sm text-zinc-300 hover:text-white transition-colors"
                    >
                        <ExternalLink className="w-4 h-4" />
                        Spaced Repetition Guide
                    </a>
                </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm">
                <strong className="block mb-1">Pro Tip:</strong>
                Spaced repetition is the only scientifically proven method for long-term retention of complex information. Never skip this.
            </div>
        </>
    );
}

function TheoryContent({ phase }: { phase: typeof CURRICULUM[0] | undefined }) {
    if (!phase) return <div className="text-zinc-400">No phase data available</div>;

    return (
        <>
            <div>
                <p className="text-zinc-400 text-lg">{phase.description}</p>
            </div>

            <div className="space-y-6">
                {phase.theoryTopics.map((topic, index) => (
                    <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/5">
                        <h3 className="text-lg font-semibold text-white mb-4">{topic.title}</h3>
                        <div className="space-y-2">
                            {topic.resources.map((resource, idx) => (
                                <a
                                    key={idx}
                                    href={resource.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-4 py-3 bg-black/20 hover:bg-black/40 border border-white/5 rounded-lg text-sm text-zinc-300 hover:text-white transition-colors group"
                                >
                                    <span className="flex-1">{resource.title}</span>
                                    <span className="text-xs text-zinc-600 uppercase">{resource.type}</span>
                                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </a>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm">
                <strong className="block mb-1">Socratic Learning:</strong>
                Don't ask LLMs for code. Ask them to explain the logic, then write it yourself.
            </div>
        </>
    );
}

function BuildContent({ phase }: { phase: typeof CURRICULUM[0] | undefined }) {
    if (!phase) return <div className="text-zinc-400">No phase data available</div>;

    const project = phase.project;

    return (
        <>
            <div>
                <p className="text-zinc-400 text-lg">{project.description}</p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                    <Code2 className="w-5 h-5" />
                    Deliverables
                </h3>
                <div className="space-y-3">
                    {project.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 text-zinc-300">
                            <div className="w-5 h-5 rounded-full border-2 border-zinc-600 flex items-center justify-center shrink-0">
                                <div className="w-2 h-2 rounded-full bg-zinc-600" />
                            </div>
                            {item}
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-4">Tech Stack</h3>
                <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                        <span
                            key={idx}
                            className="px-3 py-1.5 rounded-lg bg-black/40 text-zinc-300 text-sm font-medium border border-white/5"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            <div className="space-y-3">
                <h4 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider">Development Tools</h4>
                <div className="flex flex-wrap gap-3">
                    <a
                        href="https://github.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/5 rounded-lg text-sm text-zinc-300 hover:text-white transition-colors"
                    >
                        <Github className="w-4 h-4" />
                        GitHub
                    </a>
                </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm">
                <strong className="block mb-1">Build Daily:</strong>
                Theory without code is hallucination. A GitHub commit is the only proof of work.
            </div>
        </>
    );
}

function ReflectionContent() {
    return (
        <>
            <div>
                <p className="text-zinc-400 text-lg">
                    Take time to consolidate your learning and identify areas for improvement.
                </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-6">
                <div>
                    <label className="block text-sm font-semibold text-zinc-400 mb-2">
                        What did you learn today?
                    </label>
                    <textarea
                        className="w-full h-24 px-4 py-3 bg-black/40 border border-white/5 rounded-lg text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/20 resize-none"
                        placeholder="Reflect on key concepts and insights..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-zinc-400 mb-2">
                        What challenges did you face?
                    </label>
                    <textarea
                        className="w-full h-24 px-4 py-3 bg-black/40 border border-white/5 rounded-lg text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/20 resize-none"
                        placeholder="Note any difficulties or confusion..."
                    />
                </div>

                <div>
                    <label className="block text-sm font-semibold text-zinc-400 mb-2">
                        Tomorrow's focus
                    </label>
                    <textarea
                        className="w-full h-24 px-4 py-3 bg-black/40 border border-white/5 rounded-lg text-zinc-200 placeholder-zinc-600 focus:outline-none focus:border-white/20 resize-none"
                        placeholder="What will you tackle next..."
                    />
                </div>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-sm">
                <strong className="block mb-1">Note:</strong>
                Reflection entries are currently view-only. Persistent journaling feature coming soon.
            </div>
        </>
    );
}
