import { RoadmapCard, type RoadmapItem } from "@/app/components/ui/roadmap-card";

const PATIENT_JOURNEY_STEPS: RoadmapItem[] = [
  { step: "01", title: "Консультация", description: "", status: "active" },
  { step: "02", title: "Документы", description: "", status: "upcoming" },
  { step: "03", title: "Подбор протеза", description: "", status: "upcoming" },
  { step: "04", title: "Изготовление", description: "", status: "upcoming" },
  { step: "05", title: "Установка", description: "", status: "upcoming" },
  { step: "06", title: "Обучение", description: "", status: "upcoming" },
  { step: "07", title: "Сопровождение", description: "", status: "upcoming" },
];

export function PatientJourneySection() {
  return (
    <section className="py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <RoadmapCard
          layout="timeline"
          title="Путь пациента"
          description="Сопровождаем на всех этапах: от консультации до возвращения к полноценной жизни"
          items={PATIENT_JOURNEY_STEPS}
        />
      </div>
    </section>
  );
}
