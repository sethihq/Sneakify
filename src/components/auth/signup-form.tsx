"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { User, Mail, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function SignupForm() {
  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    toast("Auth coming soon — this will be connected to Supabase!");
  }

  return (
    <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-2">
      <div className="flex flex-col justify-center p-8 sm:p-12">
        <h1 className="text-3xl font-bold text-foreground">Sign Up</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Create your Sneakify account
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="relative">
            <User className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Full name"
              className="pl-10"
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email"
              className="pl-10"
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="password"
              placeholder="Password"
              className="pl-10"
              required
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            Sign up
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-accent hover:underline">
            Login
          </Link>
        </p>
      </div>

      <div className="relative hidden md:block">
        <Image
          src="/images/auth/signup-image.jpg"
          alt="Signup illustration"
          fill
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
