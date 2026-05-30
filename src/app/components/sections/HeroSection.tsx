import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { SplineScene } from "@/app/components/ui/splite";
import { Spotlight } from "@/app/components/ui/spotlight";

export function HeroSection() {
  return (
    <section className="section-glow relative w-full min-h-[calc(100vh-6rem)] overflow-hidden bg-background">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60 dark:opacity-100 opacity-40"
        fill="white"
      />

      <div className="absolute inset-0 bg-gradient-to-br from-blue-100/60 via-transparent to-teal-50/50 dark:from-blue-950/40 dark:via-transparent dark:to-teal-950/30" />

      <div className="relative z-10 flex min-h-[calc(100vh-6rem)] w-full flex-col lg:flex-row">
        <div className="flex flex-1 flex-col justify-center px-6 py-12 md:px-12 lg:px-16 xl:px-24 2xl:px-32">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mx-auto w-full max-w-2xl space-y-6 lg:mx-0"
          >
            <span className="inline-flex w-fit items-center rounded-full border border-border bg-muted/80 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur-sm dark:border-white/10 dark:bg-white/5 dark:text-neutral-300">
              Краснодар · 15+ лет опыта
            </span>

            <h1 className="bg-gradient-to-b from-slate-900 to-slate-600 bg-clip-text text-4xl font-bold tracking-tight text-transparent dark:from-neutral-50 dark:to-neutral-400 md:text-5xl lg:text-6xl xl:text-7xl lg:leading-[1.1]">
              Протезирование ног в Краснодаре
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg dark:text-neutral-300">
              Помогаем подобрать протез, оформить документы для получения за
              счёт государства и пройти восстановление после установки
            </p>
          </motion.div>

          <motion.div
            className="mx-auto mt-10 flex w-full max-w-2xl flex-col gap-4 sm:flex-row lg:mx-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
          >
            <motion.a
              href="#contacts"
              className="group relative inline-flex items-center justify-center overflow-hidden rounded-xl bg-gradient-to-r from-blue-600 to-teal-500 px-7 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-500/25"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              Записаться на консультацию
            </motion.a>
            <motion.a
              href="#process"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-muted/80 px-7 py-3.5 text-sm font-medium text-foreground backdrop-blur-sm transition-colors hover:bg-muted dark:border-white/10 dark:bg-white/5 dark:text-neutral-200 dark:hover:bg-white/10"
              whileHover={{ x: 4 }}
            >
              Как получить бесплатно
              <ArrowRight className="h-4 w-4" />
            </motion.a>
          </motion.div>

          <motion.div
            className="mx-auto mt-12 flex w-full max-w-2xl flex-wrap gap-8 border-t border-border pt-8 dark:border-white/10 lg:mx-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            {[
              { value: "95%", label: "успешных оформлений" },
              { value: "15+", label: "лет опыта" },
              { value: "24/7", label: "консультации" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-semibold text-foreground dark:text-white">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground dark:text-neutral-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="relative min-h-[360px] w-full flex-1 lg:min-h-0 lg:w-auto">
          <SplineScene
            scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
            className="h-full w-full min-h-[360px] lg:min-h-[calc(100vh-6rem)]"
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent md:w-24 lg:w-32" />
        </div>
      </div>
    </section>
  );
}
