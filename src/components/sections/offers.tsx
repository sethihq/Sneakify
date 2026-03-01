import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { FadeIn, ScaleIn } from "@/components/motion-wrapper";

export function Offers() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <FadeIn>
          <div className="flex flex-col items-center overflow-hidden rounded-2xl bg-muted md:flex-row">
            <div className="flex flex-1 flex-col justify-center p-8 md:p-12 lg:p-16">
              <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                Limited Offer
              </span>
              <h2 className="mt-4 text-5xl font-bold text-foreground md:text-7xl">
                50% OFF
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                On Adidas Superstar Sneakers
              </p>
              <Button asChild size="lg" variant="accent" className="mt-8 w-fit">
                <Link href="/sneakers">Shop Now</Link>
              </Button>
            </div>

            <ScaleIn delay={0.2} className="relative flex flex-1 items-center justify-center p-8">
              <Image
                src="/images/sneakers/offert.png"
                alt="Adidas Superstar 50% off"
                width={400}
                height={400}
                className="object-contain"
              />
            </ScaleIn>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
