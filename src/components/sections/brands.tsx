import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/data/brands";
import { Button } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/motion-wrapper";

export function Brands() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {brands.map((brand, index) => (
              <ScaleIn key={brand.id} delay={index * 0.15}>
                <div className="relative flex h-[300px] items-center overflow-hidden rounded-2xl bg-muted">
                  <div className="relative z-10 flex-1 p-8">
                    <h3 className="text-3xl font-bold text-foreground">
                      {brand.name}
                    </h3>
                    <p className="mt-2 text-muted-foreground">
                      {brand.description}
                    </p>
                    <Button asChild className="mt-6" variant="accent">
                      <Link href={`/sneakers?brand=${brand.id}`}>Shop Now</Link>
                    </Button>
                  </div>
                  <div className="relative h-full flex-1">
                    <Image
                      src={brand.logo}
                      alt={brand.name}
                      fill
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </ScaleIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
