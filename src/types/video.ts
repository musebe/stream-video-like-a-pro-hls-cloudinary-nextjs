/** @module types/video — shared types for the HLS streaming demo */

/** HLS quality tier with display metadata */
export interface QualityLevel {
  index: number;
  height: number;
  width: number;
  bitrate: number;
  /** Human-readable tier label */
  label: QualityLabel;
}

export type QualityLabel = "Auto" | "360p" | "480p" | "720p" | "1080p" | "4K";

/** Points per second for gamification scoring */
export const QUALITY_SCORE_RATE: Record<QualityLabel, number> = {
  Auto: 5,
  "360p": 10,
  "480p": 15,
  "720p": 25,
  "1080p": 40,
  "4K": 60,
};

/** Network condition presets for the bandwidth challenge */
export interface NetworkPreset {
  id: string;
  label: string;
  description: string;
  /** Simulated throughput for display purposes only (kbps) */
  kbps: number;
  icon: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Extreme";
}

export const NETWORK_PRESETS: NetworkPreset[] = [
  {
    id: "fiber",
    label: "Fiber",
    description: "Gigabit home connection",
    kbps: 100_000,
    icon: "⚡",
    difficulty: "Easy",
  },
  {
    id: "wifi",
    label: "WiFi",
    description: "Typical home WiFi",
    kbps: 25_000,
    icon: "📶",
    difficulty: "Easy",
  },
  {
    id: "4g",
    label: "4G Mobile",
    description: "On the go, variable signal",
    kbps: 8_000,
    icon: "📱",
    difficulty: "Medium",
  },
  {
    id: "3g",
    label: "Slow 3G",
    description: "Rural or poor signal",
    kbps: 1_500,
    icon: "🐌",
    difficulty: "Hard",
  },
];

/** Live stats emitted by the HLS player */
export interface PlayerStats {
  currentLevel: number;
  qualityLabel: QualityLabel;
  bandwidth: number;
  buffered: number;
  dropped: number;
  levelSwitches: number;
}

/** Achievement badge definition */
export interface Achievement {
  id: string;
  label: string;
  description: string;
  icon: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "first_stream",
    label: "First Stream",
    description: "Started your first HLS stream",
    icon: "🚀",
  },
  {
    id: "quality_surfer",
    label: "Quality Surfer",
    description: "Experienced 3+ automatic quality switches",
    icon: "🏄",
  },
  {
    id: "bandwidth_master",
    label: "Bandwidth Master",
    description: "Tested all network conditions",
    icon: "🏆",
  },
  {
    id: "hls_convert",
    label: "HLS Convert",
    description: "Watched an HLS stream to completion",
    icon: "✅",
  },
  {
    id: "score_hunter",
    label: "Score Hunter",
    description: "Accumulated 500 streaming points",
    icon: "🎯",
  },
];
