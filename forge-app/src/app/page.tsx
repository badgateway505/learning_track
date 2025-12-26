"use client";

import React from "react";
import { TabNavigation, Tab } from "@/components/tab-navigation";
import { DailyStepsSidebar } from "@/components/daily-steps-sidebar";
import { DailyContent } from "@/components/daily-content";
import { RoadmapView } from "@/components/roadmap-view";
import { useCurriculum } from "@/store/curriculum-context";
import { Flame, Trophy } from "lucide-react";

export default function Home() {
  const { progress, dailyState } = useCurriculum();
  const [activeTab, setActiveTab] = React.useState<Tab>("today");

  return (
    <main className="min-h-screen p-6 md:p-12 pb-32 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-white/5 pb-8">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter text-white mb-3">
            Deep Work Forge
          </h1>
          <p className="text-zinc-400 text-lg">
            Current Focus: <span className="text-white font-medium">{progress.currentPhaseId.replace('phase-', 'Phase ')}</span>
          </p>
        </div>

        <div className="flex gap-8">
          <div className="text-right">
            <div className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-1">Streak</div>
            <div className="flex items-center justify-end gap-2 text-2xl font-bold text-white">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              {progress.streak}
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-zinc-500 uppercase tracking-widest font-semibold mb-1">Progress</div>
            <div className="flex items-center justify-end gap-2 text-2xl font-bold text-white">
              <Trophy className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              {progress.completedProjectIds.length} <span className="text-zinc-600 text-lg">/ 4</span>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab Content */}
      {activeTab === "today" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar: Steps */}
          <div className="lg:col-span-4 xl:col-span-3">
            <div className="sticky top-6">
              <h2 className="text-sm font-semibold text-zinc-500 uppercase tracking-wider mb-4">
                Today's Workflow
              </h2>
              <DailyStepsSidebar />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-8 xl:col-span-9">
            <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-8 backdrop-blur-2xl shadow-2xl min-h-[600px]">
              <DailyContent />
            </div>
          </div>
        </div>
      )}

      {activeTab === "roadmap" && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <RoadmapView />
        </div>
      )}
    </main>
  );
}
