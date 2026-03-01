"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import type { Product } from "@/lib/types";
import { Badge } from "@/components/ui/badge";

export function SneakerCard({ product }: { product: Product }) {
  const hasDiscount = product.originalPrice !== undefined;
  const showSaleBadge = product.isFeatured && hasDiscount;

  return (
    <Link href={`/sneakers/${product.slug}`} className="block">
      <motion.div
        whileHover={{ scale: 1.03 }}
        transition={{ type: "tween", duration: 0.2 }}
        className="group relative rounded-2xl border border-border bg-white p-4 shadow-sm transition-shadow duration-300 hover:shadow-xl"
      >
        {showSaleBadge && (
          <Badge variant="sale" className="absolute top-4 left-4 z-10">
            Sale
          </Badge>
        )}
        {product.isNew && (
          <Badge variant="new" className="absolute top-4 right-4 z-10">
            New
          </Badge>
        )}

        <div className="flex items-center justify-center overflow-hidden rounded-xl bg-muted p-6">
          <Image
            src={product.image}
            alt={product.name}
            width={200}
            height={200}
            className="object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="mt-4 space-y-1">
          <p className="text-xs uppercase tracking-wide text-muted-foreground">
            {product.brand}
          </p>
          <h3 className="font-semibold text-foreground">{product.name}</h3>
          <div className="flex items-center gap-2">
            <span className="font-bold text-foreground">
              ${product.price.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice?.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
