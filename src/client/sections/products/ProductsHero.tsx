import { HeroOrbit } from "@/client/sections/shared/HeroOrbit";
import { productsPageContent } from "@/content/products-page";

/** Products hero: same floating-chip hero as Home, without buttons (as in the design). */
export function ProductsHero() {
  const { hero } = productsPageContent;

  return (
    <HeroOrbit
      titleId="products-title"
      titleLines={hero.titleLines}
      description={hero.description}
    />
  );
}
