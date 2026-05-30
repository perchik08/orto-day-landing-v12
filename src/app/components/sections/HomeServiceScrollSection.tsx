import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Phone } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const HOME_IMAGE =
  "https://images.unsplash.com/photo-1666886573531-48d2e3c2b684?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxoZWFsdGhjYXJlJTIwZG9jdG9yJTIwcGF0aWVudCUyMGNvbnN1bHRhdGlvbiUyMHRydXN0fGVufDF8fHx8MTc3OTk4MTgxMnww&ixlib=rb-4.1.0&q=80&w=1080";

const DETAILS = [
  {
    title: "Консультация",
    desc: "Осмотр и оценка ситуации в комфортной обстановке",
  },
  {
    title: "Замеры",
    desc: "Снятие всех необходимых мерок для изготовления",
  },
  {
    title: "География",
    desc: "Выезжаем по Краснодару и Краснодарскому краю",
  },
];

export function HomeServiceScrollSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  const imageRadius = useTransform(scrollYProgress, [0, 1], [32, 16]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.4], [0.6, 1]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <section ref={sectionRef} className="overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <motion.div
            className="space-y-8 lg:col-span-5"
            style={{ y: textY }}
          >
            <div className="space-y-6">
              <h2 className="text-3xl tracking-tight text-foreground md:text-4xl">
                Протезирование
                <br />
                на дому
              </h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Если пациенту сложно приехать в центр, специалист приедет домой
                для консультации, осмотра и замеров
              </p>
            </div>

            <div className="space-y-6">
              {DETAILS.map((item) => (
                <div
                  key={item.title}
                  className="space-y-2 border-l-2 border-accent/40 pl-6"
                >
                  <h4 className="text-foreground">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <div className="relative lg:col-span-7">
            <motion.div
              className="relative overflow-hidden shadow-2xl shadow-black/30"
              style={{
                scale: imageScale,
                borderRadius: imageRadius,
                opacity: imageOpacity,
              }}
            >
              <ImageWithFallback
                src={HOME_IMAGE}
                alt="Выездное обслуживание"
                className="h-[420px] w-full object-cover md:h-[520px] lg:h-[560px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <div className="absolute bottom-6 right-6 rounded-xl border border-white/20 bg-gradient-to-br from-teal-600 to-emerald-600 p-4 shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                    <Phone className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-white/90">Звоните</p>
                    <p className="text-sm font-bold text-white">Бесплатно</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
