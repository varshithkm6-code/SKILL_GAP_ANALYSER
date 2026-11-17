"use client";

import React, { useState } from "react";
import { Chip } from "@/components/ui/Chip";
import { useToast } from "@/components/ui/Toast";
import { PlatformBadge } from "@/components/ui/PlatformBadge";
import {
  Clock,
  Check,
  Zap,
  TrendingUp,
  Sparkles,
  Award,
  BookOpen,
  Code2,
  Trophy,
  ExternalLink
} from "lucide-react";

export interface RoadmapItemUI {
  id: string;
  skillId: string;
  skill?: { canonicalName: string };
  phase: "DAYS_30" | "DAYS_60" | "DAYS_90" | string;
  title: string;
  whyItMatters: string;
  resourceTypes: string[] | string;
  estimatedHours: number;
  milestone: string;
  projectIdea?: string | null;
  completed: boolean;
}

interface RoadmapViewProps {
  items: RoadmapItemUI[];
  onToggleComplete?: (itemId: string, newCompleted: boolean) => Promise<void>;
}

export function RoadmapView({ items, onToggleComplete }: RoadmapViewProps) {
  const { toast } = useToast();
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const totalItems = items.length;
  const completedCount = items.filter((i) => i.completed).length;
  const ptsEarned = completedCount * 4;

  const parseResources = (res: string[] | string): string[] => {
    if (Array.isArray(res)) return res;
    try {
      return JSON.parse(res);
    } catch {
      return [res];
    }
  };

  const cleanTitle = (raw: string): { cleanText: string; statusHint?: "critical" | "partial" | "strong" } => {
    const cleanText = raw.replace(/[🔴🟡🟢]/g, "").trim();
    let statusHint: "critical" | "partial" | "strong" = "partial";
    if (raw.includes("🔴") || raw.toLowerCase().includes("master") || raw.toLowerCase().includes("critical")) {
      statusHint = "critical";
    } else if (raw.includes("🟢")) {
      statusHint = "strong";
    }
    return { cleanText, statusHint };
  };

  const phases = [
    {
      key: "DAYS_30",
      label: "Month 1 (Days 1–30)",
      focus: "Foundation & Critical Gaps",
      badge: "P1 Priority",
    },
    {
      key: "DAYS_60",
      label: "Month 2 (Days 31–60)",
      focus: "Applied Projects & Integration",
      badge: "P2 Priority",
    },
    {
      key: "DAYS_90",
      label: "Month 3 (Days 61–90)",
      focus: "Mastery & Technical Interviews",
      badge: "P3 Priority",
    },
  ];

  const handleToggle = async (item: RoadmapItemUI) => {
    if (!onToggleComplete) return;
    setLoadingId(item.id);
    const newCompleted = !item.completed;

    try {
      await onToggleComplete(item.id, newCompleted);
      if (newCompleted) {
        toast({
          type: "success",
          title: "Milestone Completed! 🎉",
          description: `Career Readiness Score recalculating... +4 points awarded for ${cleanTitle(item.title).cleanText}`,
        });
      } else {
        toast({
          type: "info",
          title: "Milestone Reopened",
          description: `Career Readiness Score updated for ${cleanTitle(item.title).cleanText}`,
        });
      }
    } catch {
      toast({
        type: "error",
        title: "Action failed",
        description: "Could not update milestone status.",
      });
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Real-Time Recalculation Status Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-primary/10 via-accent/5 to-emerald-500/10 border border-primary/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5 sm:mt-0">
            <Zap className="w-5 h-5 animate-pulse" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-sm font-extrabold text-ink">
                30/60/90-Day Action Plan · Live Real-Time Recalculation
              </h4>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300/40">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping" />
                Live Recalc Active
              </span>
            </div>
            <p className="text-xs text-muted leading-relaxed">
              Check off completed milestones below to recalculate your <strong>Career Readiness Score</strong> in real time. Each milestone verified increases core proficiency and updates your overall gauge.
            </p>
            <div className="flex items-center gap-2.5 pt-2 flex-wrap">
              <span className="text-[10px] text-muted font-bold uppercase tracking-wider">Connect &amp; Certify:</span>
              <PlatformBadge platform="Coursera" variant="neon-pill" size="sm" badgeText="Coursera Certify" />
              <PlatformBadge platform="Unstop" variant="neon-pill" size="sm" badgeText="Unstop Hackathons" />
              <PlatformBadge platform="Decode" variant="neon-pill" size="sm" badgeText="Decode Labs" />
            </div>
          </div>
        </div>

        {/* Live Metrics Counters */}
        <div className="flex items-center gap-3 shrink-0 self-stretch sm:self-auto justify-between sm:justify-end border-t sm:border-t-0 border-border/60 pt-3 sm:pt-0">
          <div className="text-center px-3.5 py-2 rounded-xl bg-canvas border border-border shadow-xs">
            <span className="text-[10px] font-bold uppercase text-muted block">Milestones</span>
            <span className="text-xs font-black text-ink">{completedCount} / {totalItems}</span>
          </div>
          <div className="text-center px-3.5 py-2 rounded-xl bg-canvas border border-emerald-500/30 shadow-xs">
            <span className="text-[10px] font-bold uppercase text-emerald-600 dark:text-emerald-400 block">Score Boost</span>
            <span className="text-xs font-black text-emerald-600 dark:text-emerald-400">+{ptsEarned} Pts</span>
          </div>
        </div>
      </div>

      {/* 3-Column Horizontal Timeline on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {phases.map((phase) => {
          const phaseItems = items.filter((i) => i.phase === phase.key);
          const totalHours = phaseItems.reduce((acc, i) => acc + i.estimatedHours, 0);
          const completedCount = phaseItems.filter((i) => i.completed).length;

          return (
            <div
              key={phase.key}
              className="p-4 rounded-card border border-border bg-surface-subtle/40 flex flex-col justify-between"
            >
              {/* Column Header */}
              <div className="pb-3 border-b border-border/60 mb-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-ink">{phase.label}</span>
                  <span className="text-[11px] font-mono text-muted">
                    {completedCount}/{phaseItems.length} completed
                  </span>
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted mt-1">
                  <span>{phase.focus}</span>
                  <span className="font-mono">{totalHours}h study</span>
                </div>
              </div>

              {/* Items in Phase */}
              <div className="space-y-3 flex-1">
                {phaseItems.length === 0 ? (
                  <div className="p-4 rounded-control bg-surface border border-border/60 text-center text-xs text-muted">
                    No active gaps assigned to this phase.
                  </div>
                ) : (
                  phaseItems.map((item) => {
                    const { cleanText, statusHint } = cleanTitle(item.title);
                    const resources = parseResources(item.resourceTypes);
                    const isLoading = loadingId === item.id;

                    return (
                      <div
                        key={item.id}
                        className={`p-3.5 rounded-card border transition duration-200 ${
                          item.completed
                            ? "bg-status-strong-bg/40 border-status-strong/40 shadow-xs"
                            : "bg-surface border-border hover:border-primary/50 shadow-xs"
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {/* Animated Checkbox with Live Recalc Action */}
                          <button
                            type="button"
                            disabled={isLoading}
                            onClick={() => handleToggle(item)}
                            title={item.completed ? "Click to reopen milestone (updates score)" : "Click to complete milestone (+4 pts live recalculation)"}
                            aria-label={`Mark ${cleanText} as ${item.completed ? "incomplete" : "complete"}`}
                            className={`mt-0.5 w-6 h-6 rounded-lg flex items-center justify-center border transition-all cursor-pointer shrink-0 shadow-xs ${
                              item.completed
                                ? "bg-emerald-600 border-emerald-600 text-white scale-105"
                                : "border-border hover:border-emerald-500 bg-surface hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                            }`}
                          >
                            {isLoading ? (
                              <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            ) : item.completed ? (
                              <Check className="w-4 h-4 stroke-[3] animate-check-in text-white" />
                            ) : null}
                          </button>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap justify-between">
                              <span
                                className={`text-xs font-bold leading-tight ${
                                  item.completed ? "line-through text-muted" : "text-ink"
                                }`}
                              >
                                {cleanText}
                              </span>

                              <div className="flex items-center gap-1">
                                <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-md ${
                                  item.completed
                                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                    : "bg-primary/10 text-primary border border-primary/20"
                                }`}>
                                  +4 Pts Recalc
                                </span>
                                <Chip
                                  variant={statusHint === "critical" ? "critical" : "neutral"}
                                  className="py-0 px-1.5 text-[9px]"
                                >
                                  {statusHint === "critical" ? "Critical Gap" : "Target"}
                                </Chip>
                              </div>
                            </div>

                            <p className="text-[11px] text-muted mt-1 leading-relaxed">
                              {item.whyItMatters}
                            </p>

                            {/* Milestone / Project detail */}
                            {item.projectIdea && (
                              <div className="mt-2 p-2 rounded-control bg-surface-subtle/60 border border-border/50 text-[10px] text-muted">
                                <span className="font-semibold text-ink block">Project Deliverable:</span>
                                <span>{item.projectIdea}</span>
                              </div>
                            )}

                            {/* Learning Platforms & Hours */}
                            <div className="mt-2 pt-2 border-t border-border/40 flex flex-wrap items-center justify-between gap-1 text-[11px] text-muted font-mono">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3 text-muted" /> ~{item.estimatedHours}h study
                              </span>

                              {/* Direct Learning & Certification Links */}
                              <div className="flex items-center gap-1.5 flex-wrap pt-1 sm:pt-0">
                                <span className="text-[10px] text-muted font-sans font-semibold">Certify on:</span>
                                <PlatformBadge
                                  platform="Coursera"
                                  skillQuery={item.skill?.canonicalName || cleanText}
                                  size="sm"
                                />
                                <PlatformBadge
                                  platform="Unstop"
                                  skillQuery={item.skill?.canonicalName || cleanText}
                                  size="sm"
                                />
                                <PlatformBadge
                                  platform="Decode"
                                  skillQuery={item.skill?.canonicalName || cleanText}
                                  size="sm"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
