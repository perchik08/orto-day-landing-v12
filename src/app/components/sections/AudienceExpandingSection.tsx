import {
  Activity,
  RefreshCw,
  Search,
  Home,
  FileBadge,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";
import { ExpandingCards, type CardItem } from "@/app/components/ui/expanding-cards";

const AUDIENCE_ITEMS: CardItem[] = [
  {
    id: 1,
    title: "После ампутации",
    description: "Помогаем подобрать первый протез и адаптироваться",
    gradient: "bg-gradient-to-br from-blue-900 via-blue-950 to-slate-950",
    icon: <Activity className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    id: 2,
    title: "Замена протеза",
    description: "Обновление на более современное решение",
    gradient: "bg-gradient-to-br from-teal-900 via-teal-950 to-slate-950",
    icon: <RefreshCw className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    id: 3,
    title: "Первичный подбор",
    description: "Консультация и выбор оптимального протеза",
    gradient: "bg-gradient-to-br from-cyan-900 via-blue-950 to-slate-950",
    icon: <Search className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    id: 4,
    title: "Выезд на дом",
    description: "Консультация и замеры в комфортной обстановке",
    gradient: "bg-gradient-to-br from-emerald-900 via-teal-950 to-slate-950",
    icon: <Home className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    id: 5,
    title: "Электронный сертификат",
    description: "Оформление государственной поддержки",
    gradient: "bg-gradient-to-br from-indigo-900 via-blue-950 to-slate-950",
    icon: <FileBadge className="h-6 w-6" strokeWidth={1.5} />,
  },
  {
    id: 6,
    title: "Восстановление",
    description: "Обучение и адаптация после установки",
    gradient: "bg-gradient-to-br from-sky-900 via-teal-950 to-slate-950",
    icon: <GraduationCap className="h-6 w-6" strokeWidth={1.5} />,
  },
];

export function AudienceExpandingSection() {
  return (
    <section id="about" className="relative overflow-hidden py-32">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="mb-6 text-3xl tracking-tight text-foreground md:text-4xl">
            Кому мы помогаем
          </h2>
          <p className="max-w-2xl text-lg text-muted-foreground">
            Сопровождаем пациента на всех этапах: от первой консультации и
            подбора протеза до установки, настройки и обучения
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="flex justify-center"
        >
          <ExpandingCards items={AUDIENCE_ITEMS} defaultActiveIndex={0} />
        </motion.div>
      </div>
    </section>
  );
}
