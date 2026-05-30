import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileCheck,
  Home,
  ClipboardList,
  HeartPulse,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const FEATURES: {
  id: string;
  label: string;
  icon: LucideIcon;
  gradient: string;
  description: string;
}[] = [
  {
    id: "documents",
    label: "Оформление",
    icon: FileCheck,
    gradient: "from-blue-600/40 via-blue-900/60 to-slate-950",
    description: "Помощь в получении протеза за счёт государства",
  },
  {
    id: "home",
    label: "Выезд на дом",
    icon: Home,
    gradient: "from-teal-600/40 via-teal-900/60 to-slate-950",
    description: "Консультация и замеры в комфортной обстановке",
  },
  {
    id: "support",
    label: "Документы",
    icon: ClipboardList,
    gradient: "from-cyan-600/40 via-blue-900/60 to-slate-950",
    description: "Сопровождение на всех этапах оформления",
  },
  {
    id: "recovery",
    label: "Обучение",
    icon: HeartPulse,
    gradient: "from-emerald-600/40 via-teal-900/60 to-slate-950",
    description: "Восстановление и адаптация после установки",
  },
];

const AUTO_PLAY_INTERVAL = 4000;
const ITEM_HEIGHT = 65;

const wrap = (min: number, max: number, v: number) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

export function FeatureCarouselSection() {
  const [step, setStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const currentIndex =
    ((step % FEATURES.length) + FEATURES.length) % FEATURES.length;

  const nextStep = useCallback(() => {
    setStep((prev) => prev + 1);
  }, []);

  const handleChipClick = (index: number) => {
    const diff = (index - currentIndex + FEATURES.length) % FEATURES.length;
    if (diff > 0) setStep((s) => s + diff);
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextStep, AUTO_PLAY_INTERVAL);
    return () => clearInterval(interval);
  }, [nextStep, isPaused]);

  const getCardStatus = (index: number) => {
    const diff = index - currentIndex;
    const len = FEATURES.length;

    let normalizedDiff = diff;
    if (diff > len / 2) normalizedDiff -= len;
    if (diff < -len / 2) normalizedDiff += len;

    if (normalizedDiff === 0) return "active";
    if (normalizedDiff === -1) return "prev";
    if (normalizedDiff === 1) return "next";
    return "hidden";
  };

  return (
    <section className="relative py-20 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="relative flex min-h-[560px] flex-col overflow-hidden rounded-[2rem] border border-border lg:min-h-[520px] lg:flex-row lg:rounded-[2.5rem]">
          <div className="relative z-30 flex min-h-[320px] w-full flex-col items-start justify-center overflow-hidden bg-gradient-to-br from-slate-100 to-blue-50 px-8 py-12 dark:from-blue-950 dark:to-teal-950 md:px-12 lg:w-[42%] lg:pl-14">
            <div className="absolute inset-x-0 top-0 z-40 h-12 bg-gradient-to-b from-slate-100 to-transparent dark:from-blue-950 md:h-16" />
            <div className="absolute inset-x-0 bottom-0 z-40 h-12 bg-gradient-to-t from-blue-50 to-transparent dark:from-teal-950 md:h-16" />

            <div className="relative z-20 flex h-full w-full items-center justify-center lg:justify-start">
              {FEATURES.map((feature, index) => {
                const isActive = index === currentIndex;
                const distance = index - currentIndex;
                const wrappedDistance = wrap(
                  -(FEATURES.length / 2),
                  FEATURES.length / 2,
                  distance,
                );
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.id}
                    style={{ height: ITEM_HEIGHT, width: "fit-content" }}
                    animate={{
                      y: wrappedDistance * ITEM_HEIGHT,
                      opacity: 1 - Math.abs(wrappedDistance) * 0.25,
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 90,
                      damping: 22,
                      mass: 1,
                    }}
                    className="absolute flex items-center justify-start"
                  >
                    <button
                      type="button"
                      onClick={() => handleChipClick(index)}
                      onMouseEnter={() => setIsPaused(true)}
                      onMouseLeave={() => setIsPaused(false)}
                      className={cn(
                        "group relative flex items-center gap-4 rounded-full border px-6 py-3.5 text-left transition-all duration-500 md:px-8 md:py-4",
                        isActive
                          ? "z-10 border-blue-600 bg-white text-blue-900 dark:border-white dark:bg-white dark:text-blue-900"
                          : "border-border bg-transparent text-muted-foreground hover:border-foreground/20 hover:text-foreground dark:border-white/20 dark:text-white/60 dark:hover:border-white/40 dark:hover:text-white",
                      )}
                    >
                      <Icon
                        className={cn(
                          "h-[18px] w-[18px] transition-colors duration-500",
                          isActive ? "text-blue-700" : "text-muted-foreground dark:text-white/40",
                        )}
                        strokeWidth={2}
                      />
                      <span className="whitespace-nowrap text-sm font-medium tracking-tight md:text-[15px]">
                        {feature.label}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="relative flex min-h-[400px] flex-1 items-center justify-center overflow-hidden border-t border-border bg-muted/30 px-6 py-12 md:px-10 lg:border-t-0 lg:border-l lg:py-16 dark:bg-background/50">
            <div className="relative flex aspect-[4/5] w-full max-w-[400px] items-center justify-center">
              {FEATURES.map((feature, index) => {
                const status = getCardStatus(index);
                const isActive = status === "active";
                const isPrev = status === "prev";
                const isNext = status === "next";
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.id}
                    initial={false}
                    animate={{
                      x: isActive ? 0 : isPrev ? -80 : isNext ? 80 : 0,
                      scale: isActive ? 1 : isPrev || isNext ? 0.88 : 0.75,
                      opacity: isActive ? 1 : isPrev || isNext ? 0.45 : 0,
                      rotate: isPrev ? -2 : isNext ? 2 : 0,
                      zIndex: isActive ? 20 : isPrev || isNext ? 10 : 0,
                      pointerEvents: isActive ? "auto" : "none",
                    }}
                    transition={{
                      type: "spring",
                      stiffness: 260,
                      damping: 25,
                      mass: 0.8,
                    }}
                    className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-2xl"
                  >
                    <div
                      className={cn(
                        "absolute inset-0 bg-gradient-to-br transition-all duration-700",
                        feature.gradient,
                        isActive ? "opacity-100" : "opacity-70",
                      )}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon
                        className={cn(
                          "text-white/20 transition-all duration-700",
                          isActive ? "h-32 w-32" : "h-24 w-24",
                        )}
                        strokeWidth={1}
                      />
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 pt-24"
                        >
                          <div className="mb-3 w-fit rounded-full border border-border bg-background/90 px-4 py-1.5 text-[11px] font-medium uppercase tracking-widest text-foreground">
                            {String(index + 1).padStart(2, "0")} · {feature.label}
                          </div>
                          <p className="text-lg font-medium leading-snug tracking-tight text-white md:text-xl">
                            {feature.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
