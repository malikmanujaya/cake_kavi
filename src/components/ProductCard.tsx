"use client";

import Link from "next/link";
import { type Cake, rupees } from "@/data/cakes";
import { useCart } from "@/lib/cart";
import { PlusIcon } from "./icons";

export default function ProductCard({ cake, priority = false }: { cake: Cake; priority?: boolean }) {
  const { add } = useCart();
  const from = cake.sizes[0];
  return (
    <article className="card group relative">
      <Link href={`/cakes/${cake.slug}`} className="block">
        <div className="card-img relative aspect-[4/5] overflow-hidden rounded-[28px] bg-paper">
          <img
            src={`/cakes/${cake.slug}-sm.webp`}
            alt={cake.name}
            loading={priority ? "eager" : "lazy"}
            className={`h-full w-full object-cover ${cake.soldOut ? "grayscale-[.6] opacity-80" : ""}`}
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {cake.soldOut ? (
              <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-cream">Sold out today</span>
            ) : cake.bestseller ? (
              <span className="rounded-full bg-butter px-3 py-1 text-xs font-bold text-ink">Bestseller</span>
            ) : null}
            {cake.noticeDays === 0 && !cake.soldOut && (
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-ink">Same day</span>
            )}
          </div>
        </div>
        <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight">{cake.name}</h3>
        <p className="mt-1 line-clamp-1 text-sm text-muted">{cake.tagline}</p>
        <p className="mt-2 text-[15px]">
          <span className="text-muted">from </span>
          <b className="font-extrabold">{rupees(from.price)}</b>
          <span className="text-muted"> · {from.label}</span>
        </p>
      </Link>
      {!cake.soldOut && (
        <button
          type="button"
          onClick={() => add({ slug: cake.slug, size: from.label, flavour: cake.flavours[0], message: "", extras: [] })}
          aria-label={`Add ${cake.name} (${from.label}) to basket`}
          className="absolute right-3 top-3 grid h-11 w-11 translate-y-1 place-items-center rounded-full bg-white text-ink opacity-100 shadow-lg transition hover:bg-berry hover:text-white md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:focus-visible:opacity-100"
        >
          <PlusIcon className="h-5 w-5" />
        </button>
      )}
    </article>
  );
}
