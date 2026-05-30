import { RoadmapCard, type RoadmapItem } from "@/app/components/ui/roadmap-card";

const PROSTHESIS_STEPS: RoadmapItem[] = [
  {
    step: "01",
    title: "Первичная консультация",
    description:
      "Оцениваем ситуацию и объясняем возможные варианты получения протеза",
    status: "active",
    accent: "from-blue-500/80 via-cyan-500/40 to-transparent",
  },
  {
    step: "02",
    title: "Подготовка документов",
    description:
      "Подсказываем какие документы необходимы для оформления ИПРА и сертификата",
    status: "upcoming",
    accent: "from-cyan-500/80 via-teal-500/40 to-transparent",
  },
  {
    step: "03",
    title: "Оформление ИПРА",
    description:
      "Помогаем с получением индивидуальной программы реабилитации или электронного сертификата",
    status: "upcoming",
    accent: "from-teal-500/80 via-emerald-500/40 to-transparent",
  },
  {
    step: "04",
    title: "Подбор и изготовление",
    description:
      "Проводим осмотр, делаем замеры и подбираем оптимальное решение",
    status: "upcoming",
    accent: "from-blue-600/80 via-indigo-500/40 to-transparent",
  },
  {
    step: "05",
    title: "Установка и адаптация",
    description:
      "Устанавливаем протез, настраиваем и обучаем правильному использованию",
    status: "upcoming",
    accent: "from-indigo-500/80 via-purple-500/40 to-transparent",
  },
];

export function ProcessRoadmapSection() {
  return (
    <section id="process" className="relative overflow-hidden bg-muted/50 py-32">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
      >
        <div className="absolute -right-32 top-20 h-80 w-80 rounded-full bg-blue-600/5 blur-[100px]" />
        <div className="absolute -left-32 bottom-10 h-72 w-72 rounded-full bg-teal-500/5 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <RoadmapCard
          title="Как получить протез за счёт государства"
          description="Помогаем разобраться в документах и пройти все этапы получения технического средства реабилитации"
          items={PROSTHESIS_STEPS}
        />
      </div>
    </section>
  );
}
