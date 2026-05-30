import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/app/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/app/components/ui/card";

export interface RoadmapItem {
  step: string;
  title: string;
  description: string;
  status?: "done" | "active" | "upcoming";
  accent?: string;
}

export interface RoadmapCardProps {
  title?: string;
  description?: string;
  items: RoadmapItem[];
  className?: string;
  layout?: "grid" | "timeline";
}

const statusStyles = {
  done: {
    dot: "bg-teal-500 shadow-[0_0_12px_rgba(20,184,166,0.45)]",
    badge: "border-teal-500/30 bg-teal-500/10 text-teal-700 dark:text-teal-300",
    card: "border-teal-500/20 hover:border-teal-500/35",
    timelineDot: "bg-teal-500",
    timelineBadge: "default" as const,
  },
  active: {
    dot: "bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.45)]",
    badge: "border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    card: "border-blue-500/25 hover:border-blue-500/40",
    timelineDot: "bg-blue-500",
    timelineBadge: "default" as const,
  },
  upcoming: {
    dot: "bg-muted-foreground/30 dark:bg-white/20",
    badge: "border-border bg-muted text-muted-foreground dark:border-white/10 dark:bg-white/5",
    card: "border-border hover:border-foreground/20 dark:border-white/10 dark:hover:border-white/20",
    timelineDot: "bg-muted",
    timelineBadge: "outline" as const,
  },
};

function StepCard({
  item,
  index,
}: {
  item: RoadmapItem;
  index: number;
}) {
  const status = item.status ?? "upcoming";
  const styles = statusStyles[status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative h-full"
    >
      <div
        className={cn(
          "group relative flex h-full flex-col rounded-2xl border bg-card p-5 backdrop-blur-sm transition-all duration-300 hover:bg-muted/50 md:p-6",
          styles.card,
        )}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <Badge
            variant="outline"
            className={cn("text-[11px] font-medium tracking-wider", styles.badge)}
          >
            Шаг {item.step}
          </Badge>
          <div
            className={cn(
              "h-2 w-2 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125",
              styles.dot,
            )}
            aria-hidden
          />
        </div>

        <h4 className="mb-2 text-base font-semibold leading-snug text-foreground md:text-lg">
          {item.title}
        </h4>
        {item.description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        ) : null}

        {item.accent && (
          <div
            className={cn(
              "absolute bottom-0 left-4 right-4 h-px bg-gradient-to-r opacity-60 transition-opacity duration-300 group-hover:opacity-100 md:left-6 md:right-6",
              item.accent,
            )}
          />
        )}
      </div>
    </motion.div>
  );
}

function TimelineStep({
  item,
  index,
}: {
  item: RoadmapItem;
  index: number;
}) {
  const status = item.status ?? "upcoming";
  const styles = statusStyles[status];
  const isHighlighted = status === "done" || status === "active";

  return (
    <motion.div
      key={item.step}
      className="relative min-w-0 pt-8 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <motion.div
        whileHover={{ scale: 1.15 }}
        className={cn(
          "absolute left-1/2 top-2 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full",
          styles.timelineDot,
        )}
      >
        <div className="h-1.5 w-1.5 rounded-full bg-background" />
      </motion.div>

      <Badge
        variant={isHighlighted ? styles.timelineBadge : "outline"}
        className="mb-2 text-[11px] font-medium tracking-wide"
      >
        {item.step}
      </Badge>

      <h4 className="text-sm font-medium leading-snug text-foreground md:text-base">
        {item.title}
      </h4>
      {item.description ? (
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
          {item.description}
        </p>
      ) : null}
    </motion.div>
  );
}

function GridLayout({ items }: { items: RoadmapItem[] }) {
  return (
    <div className="relative">
      <div
        className="pointer-events-none absolute left-0 right-0 top-[2.75rem] hidden h-px bg-gradient-to-r from-transparent via-white/10 to-transparent xl:block"
        aria-hidden
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-3">
        {items.map((item, index) => (
          <StepCard key={item.step} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}

function TimelineLayout({ items }: { items: RoadmapItem[] }) {
  return (
    <div className="relative">
      <div
        className="absolute left-0 right-0 top-4 hidden h-px bg-border md:block"
        aria-hidden
      />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-7">
        {items.map((item, index) => (
          <TimelineStep key={item.step} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}

export function RoadmapCard({
  title,
  description,
  items,
  className,
  layout = "grid",
}: RoadmapCardProps) {
  return (
    <Card
      className={cn(
        "w-full border-border bg-card shadow-xl shadow-black/5 transition-all duration-300 hover:shadow-2xl dark:shadow-black/10 dark:hover:shadow-black/20",
        className,
      )}
    >
      {(title || description) && (
        <CardHeader className="pb-2">
          {title && (
            <CardTitle className="text-2xl font-semibold tracking-tight md:text-3xl">
              {title}
            </CardTitle>
          )}
          {description && (
            <CardDescription className="max-w-2xl text-base leading-relaxed">
              {description}
            </CardDescription>
          )}
        </CardHeader>
      )}

      <CardContent className="pt-2">
        {layout === "timeline" ? (
          <TimelineLayout items={items} />
        ) : (
          <GridLayout items={items} />
        )}
      </CardContent>
    </Card>
  );
}
