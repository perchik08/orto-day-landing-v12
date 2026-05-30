import {
  StackedCardsInteraction,
  type StackedCardData,
} from "@/app/components/ui/stacked-cards-interaction";

const GROUP_ONE: StackedCardData[] = [
  {
    slug: "prosthesis-shin",
    title: "Протез голени",
    description:
      "Для ампутации ниже колена. Лёгкая конструкция, комфортная посадка, повседневное использование.",
  },
  {
    slug: "prosthesis-thigh",
    title: "Протез бедра",
    description:
      "Для ампутации выше колена. Модульная система, устойчивость, надёжная фиксация.",
  },
  {
    slug: "prosthesis-training",
    title: "Лечебно-тренировочный",
    description:
      "Временное решение на этапе восстановления. Раннее восстановление и обучение ходьбе.",
  },
];

const GROUP_TWO: StackedCardData[] = [
  {
    slug: "prosthesis-bionic",
    title: "Бионический протез",
    description:
      "Современное решение с электронным управлением. Адаптация к движению и естественная походка.",
  },
  {
    slug: "prosthesis-waterproof",
    title: "Влагозащищённый протез",
    description:
      "Для повышенной защиты в быту и активности. Защита от влаги и практичность в повседневных ситуациях.",
  },
  {
    slug: "prosthesis-atypical",
    title: "Индивидуальные решения",
    description:
      "Для нестандартных случаев и особых задач. Подбор под анатомию и образ жизни.",
  },
];

export function ProsthesisTypesSection() {
  return (
    <section id="services" className="relative overflow-hidden bg-muted/50 py-32">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden
        style={{
          backgroundImage:
            "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-12 text-center md:mb-16 md:text-left">
          <h2 className="mb-4 text-3xl tracking-tight text-foreground md:text-4xl">
            Виды протезов
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground md:mx-0">
            Подбираем оптимальное решение в зависимости от образа жизни и
            медицинских показаний
          </p>
          <p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground/70 md:text-sm">
            Нажмите на карточку, проведите влево или используйте стрелки, чтобы перелистнуть
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <StackedCardsInteraction cards={GROUP_ONE} />
          <StackedCardsInteraction cards={GROUP_TWO} />
        </div>
      </div>
    </section>
  );
}
