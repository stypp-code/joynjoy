import { Badge } from "./Chip";
import { cn } from "@/lib/cn";

const tones = ["bg-teal", "bg-sun", "bg-coral text-white", "bg-navy text-white"];

export function QuoteCard({
  title,
  quote,
  name,
  place,
  index = 0,
  className,
}: {
  title: string;
  quote: string;
  name: string;
  place: string;
  index?: number;
  className?: string;
}) {
  return (
    <figure className={cn("flex h-full flex-col rounded-card bg-white p-5 shadow-[0_12px_32px_rgb(11_31_77/0.08)] md:p-6", className)}>
      <Badge tone="aqua" size="sm" className="self-start">
        Pre-opening quote
      </Badge>
      <p className="mt-3 font-splash text-[24px] leading-tight uppercase">{title}</p>
      <blockquote className="mt-2 flex-1 text-[16px] leading-relaxed">
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 border-t border-navy/10 pt-4">
        <span aria-hidden className={cn("grid size-12 shrink-0 place-items-center rounded-full font-splash text-[22px]", tones[index % tones.length])}>
          {name.charAt(0)}
        </span>
        <div>
          <p className="font-extrabold">{name}</p>
          <p className="text-[14px] text-slate">{place}</p>
        </div>
      </figcaption>
    </figure>
  );
}
