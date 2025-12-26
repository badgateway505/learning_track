"use client";

import React from "react";
import { useCurriculum } from "@/store/curriculum-context";
import { CURRICULUM, QuizQuestion } from "@/data/curriculum";
import { cn } from "@/lib/utils";
import { Check, ChevronDown, ChevronRight, Code, Layers, MonitorPlay, FileText, GraduationCap, Book, ExternalLink, HelpCircle, AlertCircle, CheckCircle2 } from "lucide-react";

export function RoadmapView() {
    const { progress, markProjectComplete, setPhase } = useCurriculum();
    const [expandedPhase, setExpandedPhase] = React.useState<string | null>(progress.currentPhaseId);

    const getResourceIcon = (type: string) => {
        switch (type) {
            case 'video': return <MonitorPlay className="w-3 h-3" />;
            case 'article': return <FileText className="w-3 h-3" />;
            case 'course': return <GraduationCap className="w-3 h-3" />;
            case 'book': return <Book className="w-3 h-3" />;
            case 'doc': return <FileText className="w-3 h-3" />;
            default: return <FileText className="w-3 h-3" />;
        }
    };

    return (
        <div className="space-y-3">
            {CURRICULUM.map((phase, index) => {
                const isCurrent = progress.currentPhaseId === phase.id;
                const isExpanded = expandedPhase === phase.id;
                const isProjectDone = progress.completedProjectIds.includes(phase.project.id);

                return (
                    <div
                        key={phase.id}
                        className={cn(
                            "group border transition-all duration-300 overflow-hidden",
                            isExpanded
                                ? "bg-zinc-900/60 border-white/10 rounded-3xl shadow-2xl"
                                : "bg-zinc-900/20 border-transparent hover:bg-zinc-900/40 rounded-2xl"
                        )}
                    >
                        <button
                            onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
                            className="w-full flex items-center justify-between p-5 text-left"
                        >
                            <div className="flex items-center gap-5">
                                <div className={cn(
                                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold shadow-inner transition-colors",
                                    isProjectDone
                                        ? "bg-emerald-500 text-black shadow-emerald-400/50"
                                        : isCurrent
                                            ? "bg-white text-black shadow-white/50"
                                            : "bg-zinc-800 text-zinc-500"
                                )}>
                                    {index + 1}
                                </div>
                                <div>
                                    <h3 className={cn("font-semibold text-lg leading-tight", isCurrent ? "text-white" : "text-zinc-400")}>
                                        {phase.title}
                                    </h3>
                                    <p className="text-sm text-zinc-500 font-medium mt-0.5">
                                        {phase.duration} <span className="mx-1.5 opacity-30">|</span> {phase.focus}
                                    </p>
                                </div>
                            </div>
                            <div className={cn("p-2 rounded-full bg-white/5 text-zinc-500 transition-transform duration-300", isExpanded && "rotate-180 bg-white/10 text-white")}>
                                <ChevronDown className="w-5 h-5" />
                            </div>
                        </button>

                        {isExpanded && (
                            <div className="px-5 pb-6 pt-2">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                    {/* Theory Card */}
                                    <div className="p-5 rounded-2xl bg-black/20 border border-white/5">
                                        <div className="flex items-center gap-2 mb-4 text-zinc-400">
                                            <Layers className="w-4 h-4" />
                                            <span className="text-xs font-bold uppercase tracking-wider">Theory Modules</span>
                                        </div>
                                        <div className="space-y-6">
                                            {phase.theoryTopics.map((topic, i) => (
                                                <div key={i} className="space-y-2">
                                                    <div className="flex items-center gap-2 text-sm font-medium text-zinc-200">
                                                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-600 shrink-0" />
                                                        {topic.title}
                                                    </div>
                                                    <div className="pl-3.5 space-y-1">
                                                        {topic.resources.map((resource, j) => (
                                                            <a
                                                                key={j}
                                                                href={resource.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className="group/link flex items-center gap-2 px-2 py-1.5 rounded-md hover:bg-white/5 transition-colors text-xs text-zinc-500 hover:text-zinc-300 block"
                                                            >
                                                                <div className="text-zinc-600 group-hover/link:text-zinc-400 transition-colors">
                                                                    {getResourceIcon(resource.type)}
                                                                </div>
                                                                <span className="truncate flex-1">{resource.title}</span>
                                                                <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                                                            </a>
                                                        ))}
                                                    </div>

                                                    {/* Quiz Section */}
                                                    {topic.quiz && topic.quiz.length > 0 && (
                                                        <div className="pl-3.5 mt-2">
                                                            <QuizSection questions={topic.quiz} />
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Project Card */}
                                    <div className="p-5 rounded-2xl bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 border border-white/10 group-hover:border-white/20 transition-colors">
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="flex items-center gap-2">
                                                <Code className="w-5 h-5 text-blue-400" />
                                                <span className="font-bold text-white tracking-tight">{phase.project.title}</span>
                                            </div>
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    markProjectComplete(phase.project.id);
                                                    if (!isProjectDone && index < CURRICULUM.length - 1) {
                                                        setPhase(CURRICULUM[index + 1].id);
                                                    }
                                                }}
                                                className={cn(
                                                    "text-xs px-3 py-1.5 rounded-full font-semibold transition-all border",
                                                    isProjectDone
                                                        ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400"
                                                        : "bg-white text-black border-transparent hover:scale-105 active:scale-95"
                                                )}
                                            >
                                                {isProjectDone ? "Completed" : "Mark Done"}
                                            </button>
                                        </div>

                                        <p className="text-sm text-zinc-400 leading-relaxed mb-5">{phase.project.description}</p>

                                        <div className="space-y-3">
                                            <h5 className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Required Deliverables</h5>
                                            {phase.project.deliverables.map((item, i) => (
                                                <div key={i} className="flex items-center gap-2.5 text-sm text-zinc-300">
                                                    <div className="w-4 h-4 rounded-full border border-zinc-600 flex items-center justify-center shrink-0">
                                                        <Check className="w-2.5 h-2.5 text-zinc-400" />
                                                    </div>
                                                    {item}
                                                </div>
                                            ))}
                                        </div>

                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {phase.project.technologies.map(tech => (
                                                <span key={tech} className="px-2.5 py-1 rounded-md bg-black/40 text-zinc-400 text-xs font-medium border border-white/5">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                );
            })}
        </div>
    );
}

function QuizSection({ questions }: { questions: QuizQuestion[] }) {
    const [isOpen, setIsOpen] = React.useState(false);
    const [answers, setAnswers] = React.useState<Record<string, number>>({});
    const [showExplanation, setShowExplanation] = React.useState<Record<string, boolean>>({});

    // Calculate progress
    const correctCount = questions.filter(q => answers[q.id] === q.correctAnswer).length;
    const isAllCorrect = correctCount === questions.length;

    const handleAnswer = (questionId: string, optionIndex: number) => {
        setAnswers(prev => ({ ...prev, [questionId]: optionIndex }));
        setShowExplanation(prev => ({ ...prev, [questionId]: true }));
    };

    if (!isOpen) {
        return (
            <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 text-xs font-medium text-zinc-500 hover:text-zinc-300 transition-colors bg-white/5 hover:bg-white/10 px-2 py-1.5 rounded-md mt-1 w-full"
            >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>Test Knowledge ({questions.length} Questions)</span>
                {isAllCorrect && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 ml-auto" />}
            </button>
        );
    }

    return (
        <div className="mt-2 p-3 rounded-xl bg-zinc-900/50 border border-white/5 space-y-4">
            <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Knowledge Check</span>
                <button
                    onClick={() => setIsOpen(false)}
                    className="text-xs text-zinc-500 hover:text-zinc-300"
                >
                    Close
                </button>
            </div>

            {questions.map((q, i) => {
                const selected = answers[q.id];
                const isAnswered = selected !== undefined;
                const isCorrect = isAnswered && selected === q.correctAnswer;

                return (
                    <div key={q.id} className="space-y-2">
                        <p className="text-sm text-zinc-200 font-medium">
                            <span className="text-zinc-500 mr-2">{i + 1}.</span>
                            {q.question}
                        </p>

                        <div className="grid gap-1.5 pl-5">
                            {q.options.map((opt, idx) => {
                                let stateStyles = "border-white/5 hover:bg-white/5 text-zinc-400";

                                if (isAnswered) {
                                    if (idx === selected) {
                                        if (idx === q.correctAnswer) {
                                            stateStyles = "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
                                        } else {
                                            stateStyles = "border-red-500/30 bg-red-500/10 text-red-400";
                                        }
                                    } else {
                                        stateStyles = "opacity-50 border-white/5";
                                    }
                                }

                                return (
                                    <button
                                        key={idx}
                                        onClick={() => handleAnswer(q.id, idx)}
                                        disabled={isCorrect}
                                        className={cn(
                                            "text-left text-xs px-3 py-2 rounded-lg border transition-all",
                                            stateStyles
                                        )}
                                    >
                                        <div className="flex items-center justify-between">
                                            <span>{opt}</span>
                                            {isAnswered && idx === selected && idx === q.correctAnswer && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                                            {isAnswered && idx === selected && idx !== q.correctAnswer && <AlertCircle className="w-3 h-3 text-red-500" />}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Explanation / Feedback */}
                        {isAnswered && (
                            <div className={cn(
                                "ml-5 text-xs p-2 rounded-md border",
                                isCorrect ? "bg-emerald-500/5 border-emerald-500/10 text-emerald-400" : "bg-red-500/5 border-red-500/10 text-red-400"
                            )}>
                                <span className="font-bold mr-1">{isCorrect ? "Correct!" : "Incorrect."}</span>
                                {isCorrect && q.explanation}
                                {!isCorrect && "Try again."}
                            </div>
                        )}
                    </div>
                );
            })}

            {isAllCorrect && (
                <div className="mt-2 p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-center text-xs text-emerald-400 font-medium animate-in zoom-in duration-300">
                    🎉 Module Mastered!
                </div>
            )}
        </div>
    );
}
