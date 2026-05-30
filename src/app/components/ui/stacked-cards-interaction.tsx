import { useRef, useState } from "react";
import { motion, type PanInfo } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const IMAGE_EXTENSIONS = ["webp", "jpg", "jpeg", "png"] as const;

function resolveProductImage(slug: string, extIndex = 0) {
  return `/images/products/${slug}.${IMAGE_EXTENSIONS[extIndex]}`;
}

function StackedCardImage({ slug, alt }: { slug: string; alt: string }) {
  const [extIndex, setExtIndex] = useState(0);

  return (
    <img
      src={resolveProductImage(slug, extIndex)}
      alt={alt}
      className="h-full w-full object-cover"
      draggable={false}
      loading="lazy"
      onError={() => {
        if (extIndex < IMAGE_EXTENSIONS.length - 1) {
          setExtIndex((i) => i + 1);
        }
      }}
    />
  );
}

const Card = ({
  className,
  slug,
  title,
  description,
}: {
  className?: string;
  slug: string;
  title: string;
  description: string;
}) => {
  return (
    <div
      className={cn(
        "h-[400px] w-full max-w-[350px] overflow-hidden rounded-2xl border border-border bg-card shadow-lg shadow-black/5 backdrop-blur-sm dark:shadow-black/20",
        className,
      )}
    >
      <div className="relative mx-2 mt-2 h-56 w-[calc(100%-1rem)] overflow-hidden rounded-xl">
        <StackedCardImage slug={slug} alt={title} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>
      <div className="flex flex-col gap-y-2 px-4 py-3">
        <h3 className="text-lg font-semibold leading-snug text-foreground">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
};

export interface StackedCardData {
  slug: string;
  title: string;
  description: string;
}

export interface StackedCardsInteractionProps {
  cards: StackedCardData[];
  spreadDistance?: number;
  rotationAngle?: number;
  className?: string;
}

type StackPosition = "front" | "middle" | "back";

const STACK_POSITIONS: StackPosition[] = ["front", "middle", "back"];

function getStackLayout(
  position: StackPosition,
  spread: boolean,
  spreadDistance: number,
  rotationAngle: number,
) {
  if (spread) {
    if (position === "front") {
      return { x: 0, y: 0, rotate: 0, scale: 1 };
    }
    if (position === "middle") {
      return { x: -spreadDistance, y: 4, rotate: -rotationAngle, scale: 0.98 };
    }
    return { x: spreadDistance, y: 4, rotate: rotationAngle, scale: 0.98 };
  }

  if (position === "front") {
    return { x: 0, y: 0, rotate: 0, scale: 1 };
  }
  if (position === "middle") {
    return { x: 0, y: -10, rotate: -1.5, scale: 0.97 };
  }
  return { x: 0, y: -20, rotate: 1.5, scale: 0.94 };
}

export function StackedCardsInteraction({
  cards,
  spreadDistance = 44,
  rotationAngle = 5,
  className,
}: StackedCardsInteractionProps) {
  const limitedCards = cards.slice(0, 3);
  const [order, setOrder] = useState(() => limitedCards.map((_, i) => i));
  const [isHovering, setIsHovering] = useState(false);
  const dragRef = useRef(0);

  const frontIndex = order[0];

  const cycleNext = () => {
    setOrder((prev) => {
      const next = [...prev];
      next.push(next.shift()!);
      return next;
    });
  };

  const cyclePrev = () => {
    setOrder((prev) => {
      const next = [...prev];
      next.unshift(next.pop()!);
      return next;
    });
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    const delta = dragRef.current - info.point.x;
    if (delta > 60) {
      cycleNext();
    } else if (delta < -60) {
      cyclePrev();
    }
    dragRef.current = 0;
  };

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-center py-4",
        className,
      )}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div className="relative h-[400px] w-full max-w-[350px]">
        {order.map((cardIndex, stackIndex) => {
          const position = STACK_POSITIONS[stackIndex];
          const card = limitedCards[cardIndex];
          const isFront = position === "front";
          const layout = getStackLayout(
            position,
            isHovering,
            spreadDistance,
            rotationAngle,
          );

          return (
            <motion.div
              key={card.slug}
              className={cn(
                "absolute inset-x-0 mx-auto",
                isFront ? "z-30 cursor-grab active:cursor-grabbing" : "z-0 pointer-events-none",
              )}
              style={{ width: "100%", maxWidth: 350, zIndex: 30 - stackIndex }}
              animate={layout}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 26,
              }}
              drag={isFront ? "x" : false}
              dragElastic={0.2}
              dragConstraints={{ left: 0, right: 0 }}
              onDragStart={(_, info: PanInfo) => {
                dragRef.current = info.point.x;
              }}
              onDragEnd={handleDragEnd}
              onClick={isFront ? cycleNext : undefined}
            >
              <Card slug={card.slug} title={card.title} description={card.description} />
            </motion.div>
          );
        })}
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Предыдущий протез"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          {limitedCards.map((card, index) => (
            <button
              key={card.slug}
              type="button"
              aria-label={`Показать: ${card.title}`}
              onClick={() => {
                const currentPos = order.indexOf(index);
                if (currentPos === 0) return;
                setOrder((prev) => {
                  const next = [...prev];
                  const target = next.splice(currentPos, 1)[0];
                  next.unshift(target);
                  return next;
                });
              }}
              className={cn(
                "h-2 rounded-full transition-all duration-300",
                index === frontIndex
                  ? "w-6 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50",
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={cycleNext}
          aria-label="Следующий протез"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export { Card };
