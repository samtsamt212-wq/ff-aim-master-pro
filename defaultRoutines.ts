import { TrainingDrill } from '../types';

export const DEFAULT_DRILLS: TrainingDrill[] = [
  {
    id: 'drill-1',
    titleAr: 'تمرين سحب الآيم للرأس (Drag Headshot)',
    titleEn: 'Drag Headshot Vertical Drill',
    descAr: 'تدرب 10 دقائق على السحب العمودي من الصدر للرأس 50 مرة متتالية.',
    descEn: 'Practice vertical flicking chest to head 50 consecutive times.',
    category: 'drag', difficulty: 'Medium', durationMinutes: 10, targetXp: 150, completed: false,
  },
  {
    id: 'drill-2',
    titleAr: 'اختبار سرعة الرد (Reaction Test)',
    titleEn: 'Reaction Time Speed Test',
    descAr: 'حقق معدل استجابة أقل من 220ms في محاكي التصويب السريع.',
    descEn: 'Achieve average reaction time under 220ms in target simulator.',
    category: 'reaction', difficulty: 'Easy', durationMinutes: 5, targetXp: 100, completed: false,
  },
  {
    id: 'drill-3',
    titleAr: 'تتبع الهدف المتحرك (Target Tracking)',
    titleEn: 'Moving Target Tracking',
    descAr: 'تتبع دمية العدو المتحركة في الشاشة بنسبة دقة لا تقل عن 80%.',
    descEn: 'Track moving enemy dummy with at least 80% accuracy.',
    category: 'tracking', difficulty: 'Hard', durationMinutes: 10, targetXp: 200, completed: false,
  },
  {
    id: 'drill-4',
    titleAr: 'تطبيق الثلج السريع (Fast Gloo Wall Practice)',
    titleEn: 'Fast Gloo Wall Drop Drill',
    descAr: 'تمرين وضع الجدار الثلجي أثناء القفز والإطلاق 30 مرة في أرض التدريب.',
    descEn: 'Practice drop-and-sit Gloo Wall placement 30 times in training ground.',
    category: 'recoil', difficulty: 'Pro', durationMinutes: 15, targetXp: 250, completed: false,
  }
];
