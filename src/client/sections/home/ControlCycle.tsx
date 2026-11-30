import { Container } from "@/client/components/Container";
import { BuildingIcon, EyeIcon, ShieldCheckIcon } from "@/client/components/icons";
import { cn } from "@/client/lib/cn";
import { stagger } from "@/client/lib/motion";
import { homeContent } from "@/content/home";

const stepIcons = {
  build: BuildingIcon,
  monitor: EyeIcon,
  strengthen: ShieldCheckIcon,
} as const;

const stepAccent = {
  engage: "text-engage-600",
  riskman: "text-riskman-600",
} as const;

/**
 * Sleek, hairline-divided three-step control cycle (Build, Monitor, Strengthen).
 */
export function ControlCycle() {
  const { controlCycle } = homeContent;

  return (
    <section
      id="control-cycle"
      aria-labelledby="control-cycle-title"
      className="scroll-mt-20 bg-surface py-20 md:py-28"
    >
      <Container>
        <div
          data-reveal="up"
          className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        >
          <h2
            id="control-cycle-title"
            className="text-[2.1rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-balance text-ink sm:text-5xl lg:text-[3.25rem]"
          >
            <span className="block">{controlCycle.titleLine1}</span>
            <span className="block">
              {controlCycle.titleLine2Prefix}
              <span className="text-muted">{controlCycle.titleLine2Accent}</span>
            </span>
          </h2>
          <p className="max-w-[380px] text-[17px] leading-relaxed text-body lg:mb-1.5">
            {controlCycle.description}
          </p>
        </div>

        <ol className="mt-10 grid border-t-2 border-line-strong md:mt-12 md:grid-cols-3">
          {controlCycle.steps.map((item, index) => {
            const Icon = stepIcons[item.icon];

            return (
              <li
                key={item.step}
                data-reveal="up"
                style={stagger(index, 100, 80)}
                className={cn(
                  "flex flex-col border-x border-b border-line bg-white p-7 sm:p-9",
                  index > 0 && "md:border-l-0",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="font-label text-xs tracking-[0.14em] text-muted uppercase">
                    {item.step}
                  </span>
                  <Icon className={cn("size-[18px]", stepAccent[item.tone])} />
                </div>

                <h3 className="mt-6 text-2xl font-bold tracking-[-0.02em] text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-body">{item.description}</p>

                <ul className="mt-auto flex flex-wrap gap-1.5 pt-6">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-md bg-surface px-2.5 py-1 text-xs font-medium text-body"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
