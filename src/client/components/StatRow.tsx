import { cn } from "@/client/lib/cn";
import { stagger } from "@/client/lib/motion";
import type { Stat } from "@/content/products-page";

const lineTones = {
  engage: "border-engage-500",
  riskman: "border-riskman-400",
} as const;

/**
 * A row of three key numbers, each with a coloured line on its left.
 * `accent` stats use the NexGen coral. They rise in one after another.
 */
export function StatRow({
  stats,
  tone,
  className,
}: {
  stats: readonly Stat[];
  tone: keyof typeof lineTones;
  className?: string;
}) {
  return (
    <dl className={cn("grid max-w-[600px] grid-cols-3 gap-4 sm:gap-8", className)}>
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          data-reveal="up"
          style={stagger(index, 100, 150)}
          className={cn(
            "flex flex-col border-l-2 pl-3 sm:pl-4",
            stat.tone === "accent" ? "border-nexgen-500" : lineTones[tone],
          )}
        >
          <dt className="order-2 mt-1.5 text-sm leading-snug text-body sm:text-[15px]">
            {stat.label}
          </dt>
          <dd className="order-1 text-[1.6rem] leading-none font-extrabold tracking-[-0.02em] text-ink sm:text-[1.75rem]">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
