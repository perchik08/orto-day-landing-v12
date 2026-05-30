import { useState, useRef } from "react";
import { motion, PanInfo } from "motion/react";

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  gradient: string;
}

interface TestimonialCardProps {
  testimonial: Testimonial;
  position: "front" | "middle" | "back";
  onShuffle: () => void;
}

function TestimonialCard({
  testimonial,
  position,
  onShuffle,
}: TestimonialCardProps) {
  const isFront = position === "front";
  const dragRef = useRef(0);

  return (
    <motion.div
      style={{
        zIndex:
          position === "front" ? 3 : position === "middle" ? 2 : 1,
      }}
      animate={{
        rotate:
          position === "front" ? "-4deg" : position === "middle" ? "0deg" : "4deg",
        x:
          position === "front"
            ? "0%"
            : position === "middle"
              ? "18%"
              : "36%",
        y: position === "front" ? 0 : position === "middle" ? 8 : 16,
        scale: position === "front" ? 1 : position === "middle" ? 0.96 : 0.92,
      }}
      drag={isFront}
      dragElastic={0.35}
      dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
      onDragStart={(_, info: PanInfo) => {
        dragRef.current = info.point.x;
      }}
      onDragEnd={(_, info: PanInfo) => {
        if (dragRef.current - info.point.x > 80) {
          onShuffle();
        }
        dragRef.current = 0;
      }}
      transition={{ duration: 0.35 }}
      className={`absolute left-0 top-0 grid h-[420px] w-[min(340px,calc(100vw-3rem))] select-none place-content-center space-y-6 rounded-2xl border border-border bg-card/90 p-8 shadow-2xl backdrop-blur-md md:h-[440px] md:w-[350px] ${
        isFront ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
      }`}
    >
      <div
        className={`mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.gradient} text-2xl font-bold text-white shadow-lg`}
      >
        {testimonial.name.charAt(0)}
      </div>
      <p className="text-center text-base leading-relaxed text-muted-foreground italic md:text-lg">
        «{testimonial.text}»
      </p>
      <div className="text-center">
        <p className="text-sm font-medium text-foreground">{testimonial.name}</p>
        <p className="text-xs text-muted-foreground">Пациент</p>
      </div>
      {isFront && (
        <p className="absolute bottom-4 left-0 right-0 text-center text-[10px] uppercase tracking-widest text-muted-foreground/60">
          Свайп влево — следующий отзыв
        </p>
      )}
    </motion.div>
  );
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Александр М.",
    text: "Помогли разобраться с документами и подобрать протез. Отдельно благодарю за спокойное объяснение каждого шага",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "Елена К.",
    text: "Было сложно ездить на консультации, поэтому выезд специалиста на дом очень помог. Всё прошло спокойно и понятно",
    gradient: "from-teal-500 to-emerald-500",
  },
  {
    id: 3,
    name: "Владимир С.",
    text: "После установки помогли с настройкой и обучением ходьбе. Стало понятнее, как адаптироваться к протезу",
    gradient: "from-blue-600 to-teal-600",
  },
];

export function TestimonialStackSection() {
  const [order, setOrder] = useState([0, 1, 2]);

  const handleShuffle = () => {
    setOrder((prev) => {
      const next = [...prev];
      next.unshift(next.pop()!);
      return next;
    });
  };

  const positions: Array<"front" | "middle" | "back"> = [
    "front",
    "middle",
    "back",
  ];

  return (
    <section className="relative overflow-hidden py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          className="mb-16 text-center md:text-left"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mb-4 text-3xl tracking-tight text-foreground md:text-4xl">
            Отзывы
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Слова пациентов, с которыми мы работали
          </p>
        </motion.div>

        <div className="relative mx-auto flex h-[480px] max-w-lg items-start justify-center md:justify-start">
          {order.map((testimonialIndex, stackIndex) => (
            <TestimonialCard
              key={TESTIMONIALS[testimonialIndex].id}
              testimonial={TESTIMONIALS[testimonialIndex]}
              position={positions[stackIndex]}
              onShuffle={handleShuffle}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
