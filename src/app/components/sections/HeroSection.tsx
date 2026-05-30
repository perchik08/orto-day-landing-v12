import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Card } from "@/app/components/ui/card";
import { SplineScene } from "@/app/components/ui/splite";
import { Spotlight } from "@/app/components/ui/spotlight";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 lg:py-24">
      <Card className="relative mx-auto max-w-7xl overflow-hidden border-white/10 bg-black/[0.96] shadow-2xl shadow-blue-500/10">
        <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="white" />

        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-transparent to-teal-950/30" />

        <div className="relative z-10 flex min-h-[520px] flex-col lg:min-h-[580px] lg:flex-row">
          <div className="flex flex-1 flex-col justify-center p-8 md:p-12 lg:p-14">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-6"
            >
              <span className="inline-flex w-fit items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-neutral-300 backdrop-blur-sm">
                Краснодар · 15+ лет опыта
              </span>

              <h1 className="bg-gradient-to-b from-neutral-50 to-neutral-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl lg:text-6xl lg:leading-[1.1]">
                Протезирование ног в Краснодаре
              </h1>

              <p className="max-w-lg text-base leading-relaxed text-neutral-300 md:text-lg">
                Помогаем подобрать протез, оформить документы для получения за
                счёт государства и пройти восстановление после установки
              </p>
            </motion.div>

            <motion.div
              className="mt-10 flex flex-col gap-4 sm:flex-row"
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
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-7 py-3.5 text-sm font-medium text-neutral-200 backdrop-blur-sm transition-colors hover:bg-white/10"
                whileHover={{ x: 4 }}
              >
                Как получить бесплатно
                <ArrowRight className="h-4 w-4" />
              </motion.a>
            </motion.div>

            <motion.div
              className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8"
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
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="text-xs text-neutral-400">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="relative min-h-[320px] flex-1 lg:min-h-0">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="h-full w-full"
            />
            <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/80 to-transparent lg:w-32" />
          </div>
        </div>
      </Card>
    </section>
  );
}
