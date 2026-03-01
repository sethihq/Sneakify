import { getWomensProducts } from "@/lib/data/products";
import { SneakerCard } from "@/components/sneaker-card";
import { SectionHeader } from "@/components/section-header";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

export function Women() {
  const products = getWomensProducts();

  return (
    <section id="women" className="bg-muted py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeader title="Women's Sneakers" />
        </FadeIn>
        <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
