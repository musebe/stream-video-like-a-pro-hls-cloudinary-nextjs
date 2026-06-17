"use client";

/** @module achievement-toast — pop-up badge notification for gamification milestones */

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import type { Achievement } from "@/types/video";

interface AchievementToastProps {
  achievement: Achievement | null;
  onDismiss: () => void;
}

export function AchievementToast({ achievement, onDismiss }: AchievementToastProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!achievement) return;
    setVisible(true);
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDismiss, 300);
    }, 3500);
    return () => clearTimeout(timer);
  }, [achievement, onDismiss]);

  if (!achievement) return null;

  return (
    <div
      className={cn(
        "fixed bottom-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300",
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
    >
      <div className="flex items-center gap-3 rounded-xl border border-amber-700/50 bg-amber-950/90 px-5 py-3 shadow-[0_0_24px_rgba(251,191,36,0.2)] backdrop-blur-sm">
        <span className="text-2xl">{achievement.icon}</span>
        <div>
          <p className="text-sm font-semibold text-amber-300">{achievement.label} Unlocked!</p>
          <p className="text-xs text-amber-600/80">{achievement.description}</p>
        </div>
      </div>
    </div>
  );
}
