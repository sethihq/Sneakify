import { getFeaturedProducts } from "@/lib/data/products";
import { SneakerCard } from "@/components/sneaker-card";
import { SectionHeader } from "@/components/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

export function Featured() {
  const products = getFeaturedProducts();

  return (
    <section id="featured" className="py-20">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeader title="Featured" />
        </FadeIn>
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {products.map((product) => (
            <StaggerItem key={product.id}>
              <SneakerCard product={product} />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
