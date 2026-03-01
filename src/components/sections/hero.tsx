"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative min-h-dvh bg-muted">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(249,115,22,0.05),transparent_70%)]" />

      <div className="mx-auto flex min-h-dvh max-w-7xl flex-col items-center justify-center gap-12 px-6 py-24 md:flex-row md:gap-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-center md:text-left"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground"
          >
            <span className="inline-block h-2 w-2 rounded-full bg-accent" />
            New in
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-4 font-display text-4xl font-extrabold leading-tight text-foreground md:text-6xl"
          >
            YEEZY
            <br />
            BOOST SPLY
            <br />
            - 350
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-md text-muted-foreground md:mx-0 mx-auto"
          >
            The iconic Yeezy Boost 350 featuring Primeknit upper and full-length
            Boost cushioning for unmatched comfort and style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-8"
          >
            <Button asChild size="lg" variant="accent">
              <Link href="/sneakers">Explore Now</Link>
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex flex-1 items-center justify-center"
        >
          <div className="relative h-[300px] w-[300px] rounded-full bg-[#141414] md:h-[400px] md:w-[400px]">
            <Image
              src="/images/sneakers/imghome.png"
              alt="Yeezy Boost 350"
              width={500}
              height={500}
              className="absolute top-1/2 left-1/2 w-[120%] max-w-none -translate-x-1/2 -translate-y-1/2 -rotate-[30deg] drop-shadow-2xl"
              priority
            />
          </div>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-6 w-6 text-muted-foreground" />
      </motion.div>
    </section>
  );
}
