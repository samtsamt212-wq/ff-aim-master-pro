import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Play, Square, Trophy, Zap, Target, Flame, Volume2, VolumeX } from 'lucide-react';
import { AimSessionResult, Language } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { soundFx } from '../utils/audio';

interface InteractiveAimGymProps {
  lang: Language;
  onFinishSession: (result: AimSessionResult) => void;
}

type DrillMode = 'drag' | 'reaction' | 'tracking' | 'recoil';

interface TargetState {
  x: number; y: number; radius: number; headYOffset: number;
  vx: number; vy: number; active: boolean;
}

export const InteractiveAimGym: React.FC<InteractiveAimGymProps> = ({ lang, onFinishSession }) => {
  const t = TRANSLATIONS[lang];
  const [activeMode, setActiveMode] = useState<DrillMode>('drag');
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [score, setScore] = useState(0);
  const [headshots, setHeadshots] = useState(0);
  const [totalShots, setTotalShots] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [reactionTimes, setReactionTimes] = useState<number[]>([]);
  const [currentReactionStart, setCurrentReactionStart] = useState<number | null>(null);
  const [lastReactionMs, setLastReactionMs] = useState<number | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const requestRef = useRef<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const targetRef = useRef<TargetState>({ x: 200, y: 150, radius: 35, headYOffset: -20, vx: 2, vy: 1.5, active: true });

  const triggerHeadshotSound = useCallback(() => { if (soundEnabled) soundFx.playHeadshot(); }, [soundEnabled]);
  const triggerBodySound = useCallback(() => { if (soundEnabled) soundFx.playBodyHit(); }, [soundEnabled]);

  const spawnTarget = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const width = canvas.width / dpr;
    const height = canvas.height / dpr;
    const padding = 60;
    targetRef.current = {
      x: Math.random() * (width - padding * 2) + padding,
      y: Math.random() * (height - padding * 2) + padding,
      radius: activeMode === 'reaction' ? 25 : 32,
      headYOffset: -18,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 3,
      active: true
    };
    if (activeMode === 'reaction') setCurrentReactionStart(Date.now());
  }, [activeMode]);

  const handleStop = useCallback(() => {
    setIsRunning(false);
    if (requestRef.current) cancelAnimationFrame(requestRef.current);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
    const hsPct = totalShots > 0 ? Math.round((headshots / totalShots) * 100) : 0;
    const avgReact = reactionTimes.length > 0 ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : undefined;
    const result: AimSessionResult = {
      id: Date.now().toString(), date: new Date().toISOString().split('T')[0], mode: activeMode,
      score, headshots, totalShots, headshotPercentage: hsPct, avgReactionTimeMs: avgReact,
      accuracy: totalShots > 0 ? Math.min(100, Math.round((headshots / totalShots) * 100)) : 0
    };
    onFinishSession(result);
    if (soundEnabled) soundFx.playAchievement();
  }, [activeMode, score, headshots, totalShots, reactionTimes, soundEnabled, onFinishSession]);

  const handleStart = useCallback(() => {
    setScore(0); setHeadshots(0); setTotalShots(0); setTimeLeft(30);
    setReactionTimes([]); setLastReactionMs(null); setIsRunning(true); spawnTarget();
  }, [spawnTarget]);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => { if (prev <= 1) { handleStop(); return 0; } return prev - 1; });
      }, 1000);
    }
    return () => { if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; } };
  }, [isRunning, timeLeft, handleStop]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();
      const cssWidth = Math.max(320, Math.floor(rect.width));
      const cssHeight = Math.max(280, Math.floor(rect.height));
      if (canvas.width !== cssWidth * dpr || canvas.height !== cssHeight * dpr) {
        canvas.width = cssWidth * dpr; canvas.height = cssHeight * dpr;
        canvas.style.width = `${cssWidth}px`; canvas.style.height = `${cssHeight}px`;
        const ctx = canvas.getContext('2d');
        if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
    };
    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(container);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!isRunning) return;
    const render = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const width = canvas.width / dpr;
      const height = canvas.height / dpr;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0b1120'; ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = 'rgba(234, 179, 8, 0.08)'; ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 30) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke(); }
      for (let y = 0; y < height; y += 30) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke(); }

      if (activeMode === 'tracking' && targetRef.current.active) {
        const t = targetRef.current;
        t.x += t.vx; t.y += t.vy;
        if (t.x - t.radius < 20 || t.x + t.radius > width - 20) t.vx *= -1;
        if (t.y - t.radius < 20 || t.y + t.radius > height - 20) t.vy *= -1;
      }

      if (targetRef.current.active) {
        const { x, y, radius, headYOffset } = targetRef.current;
        ctx.beginPath(); ctx.arc(x, y + 12, radius * 0.9, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(59, 130, 246, 0.4)'; ctx.fill();
        ctx.strokeStyle = '#3b82f6'; ctx.lineWidth = 3; ctx.stroke();
        const headRadius = radius * 0.55;
        const headY = y + headYOffset;
        ctx.beginPath(); ctx.arc(x, headY, headRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444'; ctx.fill();
        ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(x, headY, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff'; ctx.fill();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 11px Tajawal, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('HEADSHOT +100', x, headY - headRadius - 6);
      }
      requestRef.current = requestAnimationFrame(render);
    };
    requestRef.current = requestAnimationFrame(render);
    return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); };
  }, [isRunning, activeMode]);

  const getCanvasCoordinates = useCallback((clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const scaleX = (canvas.width / dpr) / rect.width;
    const scaleY = (canvas.height / dpr) / rect.height;
    return { x: (clientX - rect.left) * scaleX, y: (clientY - rect.top) * scaleY };
  }, []);

  const processShot = useCallback((clientX: number, clientY: number) => {
    if (!isRunning) return;
    const { x: canvasX, y: canvasY } = getCanvasCoordinates(clientX, clientY);
    const { x, y, radius, headYOffset } = targetRef.current;
    const headY = y + headYOffset;
    const headRadius = radius * 0.55;
    const dxHead = canvasX - x; const dyHead = canvasY - headY;
    const distHead = Math.sqrt(dxHead * dxHead + dyHead * dyHead);
    const dxBody = canvasX - x; const dyBody = canvasY - (y + 12);
    const distBody = Math.sqrt(dxBody * dxBody + dyBody * dyBody);
    setTotalShots((prev) => prev + 1);
    if (distHead <= headRadius) {
      setScore((prev) => prev + 100); setHeadshots((prev) => prev + 1); triggerHeadshotSound();
      if (activeMode === 'reaction' && currentReactionStart) {
        const ms = Date.now() - currentReactionStart;
        setLastReactionMs(ms); setReactionTimes((prev) => [...prev, ms]);
      }
      spawnTarget();
    } else if (distBody <= radius) {
      setScore((prev) => prev + 25); triggerBodySound(); spawnTarget();
    }
  }, [isRunning, getCanvasCoordinates, activeMode, currentReactionStart, spawnTarget, triggerHeadshotSound, triggerBodySound]);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => { processShot(e.clientX, e.clientY); }, [processShot]);
  const handleCanvasTouch = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    const touch = e.changedTouches[0];
    if (touch) processShot(touch.clientX, touch.clientY);
  }, [processShot]);

  const getReactionGrade = (avgMs: number | null) => {
    if (!avgMs) return '---';
    if (avgMs < 200) return '⚡ GOD LEVEL (Grandmaster)';
    if (avgMs < 250) return '🔥 HEROIC (PRO)';
    if (avgMs < 300) return '🎯 GOLD (Advanced)';
    return '🌱 BRONZE (Keep Practicing)';
  };

  const avgReaction = reactionTimes.length > 0 ? Math.round(reactionTimes.reduce((a, b) => a + b, 0) / reactionTimes.length) : null;

  return (
    <div className="space-y-6 select-none">
      <div className="bg-gradient-to-r from-slate-900 via-amber-950/40 to-slate-900 border border-amber-500/30 rounded-2xl p-5 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider mb-1">
            <Zap className="w-4 h-4" /><span>{t.gymTitle}</span>
          </div>
          <h2 className="text-2xl font-black text-slate-100">{lang === 'ar' ? 'محاكي التصويب ورد الفعل السريع' : 'Real-time Aim & Reflex Simulator'}</h2>
          <p className="text-sm text-slate-300">{t.gymSub}</p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setSoundEnabled((s) => !s)} className="p-2.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-400 transition-all text-xs press-effect" title="Toggle Sound Effects">
            {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
          {!isRunning ? (
            <button onClick={handleStart} className="bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 hover:brightness-110 text-slate-950 font-black text-sm px-6 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-2 press-effect animate-pulse-glow">
              <Play className="w-4 h-4 fill-slate-950" /><span>{t.startExercise}</span>
            </button>
          ) : (
            <button onClick={handleStop} className="bg-red-600 hover:bg-red-500 text-slate-100 font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg transition-all flex items-center gap-2 press-effect">
              <Square className="w-4 h-4 fill-slate-100" /><span>{t.stopExercise}</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { id: 'drag', label: t.modeDrag, icon: Target, desc: 'سحب الآيم للرأس' },
          { id: 'reaction', label: t.modeReaction, icon: Zap, desc: 'قياس سرعة الرد' },
          { id: 'tracking', label: t.modeTracking, icon: Flame, desc: 'تتبع الهدف المتحرك' },
          { id: 'recoil', label: t.modeRecoil, icon: Trophy, desc: 'التحكم بالارتداد' }
        ].map((m) => {
          const Icon = m.icon;
          const isSelected = activeMode === m.id;
          return (
            <button key={m.id} disabled={isRunning} onClick={() => setActiveMode(m.id as DrillMode)}
              className={`p-3.5 rounded-xl border text-right transition-all flex flex-col justify-between press-effect ${
                isSelected ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/10 border-amber-500 text-slate-100 ring-2 ring-amber-500/30' : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              } ${isRunning ? 'opacity-60 cursor-not-allowed' : ''}`}>
              <div className="flex justify-between items-center mb-1">
                <Icon className={`w-4 h-4 ${isSelected ? 'text-amber-400' : 'text-slate-500'}`} />
                {isSelected && <span className="w-2 h-2 rounded-full bg-amber-400" />}
              </div>
              <div>
                <strong className="block text-xs sm:text-sm font-bold text-slate-100">{m.label}</strong>
                <span className="text-[11px] text-slate-400">{m.desc}</span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
        <div><span className="text-slate-400 text-xs block">{t.score}</span><strong className="text-amber-400 font-mono text-2xl font-bold">{score}</strong></div>
        <div><span className="text-slate-400 text-xs block">{t.headshots}</span><strong className="text-red-400 font-mono text-2xl font-bold">{headshots}/{totalShots}</strong></div>
        <div><span className="text-slate-400 text-xs block">{lang === 'ar' ? 'الوقت المتبقي' : 'Time Left'}</span><strong className={`font-mono text-2xl font-bold ${timeLeft <= 5 ? 'text-red-500 animate-pulse' : 'text-slate-100'}`}>{timeLeft}s</strong></div>
        <div><span className="text-slate-400 text-xs block">{activeMode === 'reaction' ? 'أسرع رد فعل' : t.accuracy}</span><strong className="text-emerald-400 font-mono text-2xl font-bold">{activeMode === 'reaction' ? (lastReactionMs ? `${lastReactionMs}ms` : '---') : `${totalShots > 0 ? Math.round((headshots / totalShots) * 100) : 0}%`}</strong></div>
      </div>

      <div ref={containerRef} className="relative bg-slate-950 border-2 border-amber-500/30 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center min-h-[380px] touch-none">
        <canvas ref={canvasRef} onClick={handleCanvasClick} onTouchStart={handleCanvasTouch} className="w-full h-full max-h-[420px] cursor-crosshair touch-none block" />
        {!isRunning && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center z-10">
            <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-400 flex items-center justify-center mb-3">
              <Target className="w-8 h-8 animate-bounce" />
            </div>
            <h3 className="text-xl font-bold text-slate-100 mb-1">{lang === 'ar' ? 'جاهز لبدء تدريب الآيم؟' : 'Ready to Start Aim Drill?'}</h3>
            <p className="text-xs text-slate-300 max-w-md mb-4">{lang === 'ar' ? 'انقر على زر البدء واستهدف الدائرة الحمراء العلوية (Headshot) للحصول على أقصى عدد من النقاط!' : 'Click Start and aim for the top red circle to score maximum Headshots!'}</p>
            {avgReaction && (
              <div className="mb-4 bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl text-xs">
                <span className="text-slate-400">آخر معدل استجابة: </span>
                <span className="text-amber-400 font-bold font-mono text-sm">{avgReaction}ms </span>
                <span className="text-emerald-400 font-bold">({getReactionGrade(avgReaction)})</span>
              </div>
            )}
            <button onClick={handleStart} className="bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-sm px-6 py-3 rounded-xl shadow-xl transition-all hover:scale-105 press-effect">{t.startExercise}</button>
          </div>
        )}
      </div>
    </div>
  );
};
