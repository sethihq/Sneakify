"use client";

import { type FormEvent, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FadeIn } from "@/components/motion-wrapper";

export function Newsletter() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    toast("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <section className="bg-gradient-to-br from-neutral-900 to-neutral-800 py-20">
      <FadeIn>
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Subscribe And Get 10% OFF
          </h2>
          <p className="mt-4 text-white/60">
            Get 10% discount on all products when you subscribe to our newsletter.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 border-white/20 bg-white/10 text-white placeholder:text-white/40 focus-visible:ring-white/30"
              required
            />
            <Button
              type="submit"
              variant="accent"
            >
              Subscribe
            </Button>
          </form>
        </div>
      </FadeIn>
    </section>
  );
}
