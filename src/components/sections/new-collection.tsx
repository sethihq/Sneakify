import Image from "next/image";
import Link from "next/link";
import { getNewProducts } from "@/lib/data/products";
import { SneakerCard } from "@/components/sneaker-card";
import { SectionHeader } from "@/components/section-header";
import { FadeIn, ScaleIn, StaggerContainer, StaggerItem } from "@/components/motion-wrapper";

export function NewCollection() {
  const newProducts = getNewProducts();
  const heroProduct = newProducts[0];
  const gridProducts = newProducts.slice(1);

  return (
    <section id="new" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <SectionHeader title="New Collection" />
        </FadeIn>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <ScaleIn className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-muted p-8 lg:col-span-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Men&apos;s Shoes
              </span>
              <p className="mt-2 text-2xl font-bold text-foreground">
                From ${heroProduct?.price.toFixed(2)}
              </p>
            </div>

            <div className="my-6 flex items-center justify-center">
              <Image
                src={heroProduct?.image ?? "/images/sneakers/new1.png"}
                alt={heroProduct?.name ?? "New arrival"}
                width={300}
                height={300}
                className="object-contain"
              />
            </div>

            <Link
              href="/sneakers"
              className="text-sm font-semibold text-foreground underline underline-offset-4 transition-colors hover:text-muted-foreground"
            >
              View Collection
            </Link>
          </ScaleIn>

          <StaggerContainer className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-3">
            {gridProducts.map((product) => (
              <StaggerItem key={product.id}>
                <SneakerCard product={product} />
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
