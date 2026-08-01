export type Language = 'ar' | 'en';
export type ThemeMode = 'dark' | 'light' | 'oled';

export interface SensitivityProfile {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  awmScope: number;
  freeLook: number;
  dpi: number;
  buttonSize: number;
  dragSpeed: number;
  deviceModel: string;
}

export interface DevicePreset {
  id: string;
  name: string;
  category: 'iphone' | 'samsung' | 'xiaomi' | 'realme' | 'huawei' | 'emulator';
  recommendedDpi: number;
  recommendedButtonSize: number;
  profile: SensitivityProfile;
  tipsAr: string;
  tipsEn: string;
}

export interface TrainingDrill {
  id: string;
  titleAr: string;
  titleEn: string;
  descAr: string;
  descEn: string;
  category: 'drag' | 'reaction' | 'tracking' | 'recoil';
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Pro';
  durationMinutes: number;
  targetXp: number;
  completed: boolean;
}

export interface AimSessionResult {
  id: string;
  date: string;
  mode: 'drag' | 'reaction' | 'tracking' | 'recoil';
  score: number;
  headshots: number;
  totalShots: number;
  headshotPercentage: number;
  avgReactionTimeMs?: number;
  accuracy: number;
}

export interface VideoGuide {
  id: string;
  titleAr: string;
  titleEn: string;
  category: 'headshot' | 'onetap' | 'gloowall' | 'hud' | 'sniper';
  descriptionAr: string;
  descriptionEn: string;
  duration: string;
  level: 'مبتدئ' | 'متوسط' | 'محترف' | 'Grandmaster';
  videoUrl: string;
  thumbnail: string;
  stepsAr: string[];
  stepsEn: string[];
  proTipsAr: string[];
  proTipsEn: string[];
}

export interface SupportTicket {
  id: string;
  subject: string;
  category: 'game_lag' | 'sensitivity_issue' | 'ban_safety' | 'account_sync' | 'other';
  status: 'Open' | 'Resolved' | 'In Progress';
  createdAt: string;
  messages: { sender: 'user' | 'support'; text: string; time: string }[];
}

export interface UserStats {
  xp: number;
  level: number;
  rankTitle: string;
  streakDays: number;
  lastClaimDate: string;
  totalTrainingMinutes: number;
  headshotPercentage: number;
  avgReactionMs: number;
  isProTrialActive: boolean;
  proTrialExpiresAt?: string;
  customCrosshair: string;
  notificationsEnabled: boolean;
  notificationTime: string;
  cloudSyncEnabled: boolean;
  lastCloudSync: string;
}
