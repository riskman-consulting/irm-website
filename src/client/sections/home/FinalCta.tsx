import { CenteredCta } from "@/client/sections/shared/CenteredCta";
import { homeContent } from "@/content/home";

export function FinalCta() {
  const { finalCta } = homeContent;

  return (
    <CenteredCta
      id="final-cta-title"
      title={finalCta.title}
      description={finalCta.description}
      cta={finalCta.cta}
      withArrow
      bordered
    />
  );
}
