import { DevicePreset } from '../types';

export const DEVICE_PRESETS: DevicePreset[] = [
  {
    id: 'iphone-13-15',
    name: 'iPhone 13 / 14 / 15 Pro Max',
    category: 'iphone',
    recommendedDpi: 120,
    recommendedButtonSize: 45,
    profile: {
      general: 98, redDot: 95, scope2x: 92, scope4x: 88, awmScope: 60, freeLook: 80,
      dpi: 120, buttonSize: 45, dragSpeed: 9, deviceModel: 'iPhone 13 / 14 / 15 Pro Max'
    },
    tipsAr: 'شاشات الآيفون فائقة الاستجابة (120Hz). يُفضل وضع زر الإطلاق في الأسفل قليلاً مع سحب مباشر مستقيم للرأس.',
    tipsEn: 'iPhone screens have ultra-fast response time (120Hz). Keep fire button near bottom and drag straight up.'
  },
  {
    id: 'samsung-s23-s24',
    name: 'Samsung Galaxy S23 / S24 Ultra',
    category: 'samsung',
    recommendedDpi: 560,
    recommendedButtonSize: 48,
    profile: {
      general: 100, redDot: 98, scope2x: 95, scope4x: 90, awmScope: 65, freeLook: 85,
      dpi: 560, buttonSize: 48, dragSpeed: 8, deviceModel: 'Samsung Galaxy S23 / S24 Ultra'
    },
    tipsAr: 'قم بتفعيل ميزة "Game Booster" وتقليل زمن استجابة اللمس. DPI 560 يعطي حركة دائرية ممتازة لوان تاب (One-Tap).',
    tipsEn: 'Enable Game Booster and touch response fix. 560 DPI provides perfect circular tracking for one-taps.'
  },
  {
    id: 'poco-x3-x6-pro',
    name: 'Poco X3 Pro / X6 Pro / F5',
    category: 'xiaomi',
    recommendedDpi: 480,
    recommendedButtonSize: 52,
    profile: {
      general: 99, redDot: 96, scope2x: 90, scope4x: 85, awmScope: 55, freeLook: 75,
      dpi: 480, buttonSize: 52, dragSpeed: 9, deviceModel: 'Poco X3 Pro / X6 Pro / F5'
    },
    tipsAr: 'أجهزة Poco ممتازة لمعالج اللمس (240Hz/480Hz Touch Sampling). زر الإطلاق بحجم 52% يعطي ثبات قوي.',
    tipsEn: 'Poco devices feature high touch sampling rate. 52% button size guarantees consistent headshot drag.'
  },
  {
    id: 'xiaomi-redmi-note',
    name: 'Xiaomi Redmi Note 11 / 12 / 13 Pro',
    category: 'xiaomi',
    recommendedDpi: 450,
    recommendedButtonSize: 50,
    profile: {
      general: 100, redDot: 100, scope2x: 96, scope4x: 92, awmScope: 70, freeLook: 90,
      dpi: 450, buttonSize: 50, dragSpeed: 8, deviceModel: 'Redmi Note 11 / 12 / 13 Pro'
    },
    tipsAr: 'لأن الشاشة متدرجة الحساسية، يُفضل إبقاء الحساسية العامة 100 مع زيادة DPI إلى 450 للحصول على سرعة السحب المطلوبة.',
    tipsEn: 'Keep General sensitivity at 100 and bump DPI to 450 for optimal drag speed.'
  },
  {
    id: 'realme-gt-infinix',
    name: 'Realme GT / Infinix Note 30',
    category: 'realme',
    recommendedDpi: 420,
    recommendedButtonSize: 55,
    profile: {
      general: 97, redDot: 94, scope2x: 88, scope4x: 84, awmScope: 50, freeLook: 70,
      dpi: 420, buttonSize: 55, dragSpeed: 7, deviceModel: 'Realme GT / Infinix Note 30'
    },
    tipsAr: 'استخدم خيار "حساسية الحركة" في إعدادات الهاتف لتسريع الاستجابة. زر الإطلاق 55% يمنع تخطي الرأس فوق الهدف.',
    tipsEn: 'Use motion sensitivity setting in system to speed up touch. 55% button size stops over-shooting heads.'
  },
  {
    id: 'huawei-p50-mate',
    name: 'Huawei P50 Pro / Mate 50',
    category: 'huawei',
    recommendedDpi: 400,
    recommendedButtonSize: 50,
    profile: {
      general: 100, redDot: 96, scope2x: 91, scope4x: 86, awmScope: 60, freeLook: 80,
      dpi: 400, buttonSize: 50, dragSpeed: 8, deviceModel: 'Huawei P50 Pro / Mate 50'
    },
    tipsAr: 'تأكد من إيقاف "تعديل السطوع الآلي" وألعاب خفض إطار الشاشة للحصول على 90 إطار ثابت.',
    tipsEn: 'Ensure auto-brightness throttling is OFF for stable 90 FPS rendering.'
  },
  {
    id: 'pc-emulator-bluestacks',
    name: 'PC Emulator (BlueStacks / LDPlayer)',
    category: 'emulator',
    recommendedDpi: 240,
    recommendedButtonSize: 40,
    profile: {
      general: 82, redDot: 75, scope2x: 70, scope4x: 65, awmScope: 45, freeLook: 50,
      dpi: 240, buttonSize: 40, dragSpeed: 10, deviceModel: 'PC Emulator (BlueStacks 5 / LDPlayer 9)'
    },
    tipsAr: 'للماوس (Mouse DPI 800 - 1600): حساسية Y=1.85 وحساسية X=1.2. تمنع استقرار الآيم فوق رأس الخصم بدون اهتزاز.',
    tipsEn: 'For Mouse (800-1600 DPI): Y-sensitivity=1.85 and X-sensitivity=1.2 for smooth vertical headshot lock.'
  }
];
