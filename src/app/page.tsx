import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/sections/hero";
import { Featured } from "@/components/sections/featured";
import { Brands } from "@/components/sections/brands";
import { Women } from "@/components/sections/women";
import { Offers } from "@/components/sections/offers";
import { NewCollection } from "@/components/sections/new-collection";
import { Newsletter } from "@/components/sections/newsletter";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Featured />
      <Brands />
      <Women />
      <Offers />
      <NewCollection />
      <Newsletter />
      <Footer />
    </main>
  );
}
