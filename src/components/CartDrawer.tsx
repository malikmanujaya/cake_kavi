"use client";

import Link from "next/link";
import { useEffect } from "react";
import { cakeBySlug, extras, rupees } from "@/data/cakes";
import { unitPrice, useCart } from "@/lib/cart";
import { BagIcon, CloseIcon, MinusIcon, PlusIcon } from "./icons";

export default function CartDrawer() {
  const { items, open, setOpen, setQty, remove, subtotal, count } = useCart();

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Your basket">
      <button type="button" aria-label="Close basket" className="fade-enter absolute inset-0 bg-ink/45 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
      <aside className="drawer-enter absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-cream shadow-2xl">
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <h2 className="text-xl font-extrabold tracking-tight">
            Your basket <span className="text-muted">({count})</span>
          </h2>
          <button type="button" className="grid h-10 w-10 place-items-center rounded-full bg-ink/5" aria-label="Close basket" onClick={() => setOpen(false)}>
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <span className="grid h-20 w-20 place-items-center rounded-full bg-paper text-berry">
              <BagIcon className="h-9 w-9" />
            </span>
            <p className="text-lg font-bold">Nothing here yet</p>
            <p className="text-muted">Every story needs a cake. Pick one and it will wait for you here.</p>
            <Link href="/shop" className="btn btn-ink mt-2" onClick={() => setOpen(false)}>
              Browse cakes
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-ink/10 overflow-y-auto px-6">
              {items.map((i) => {
                const cake = cakeBySlug(i.slug);
                if (!cake) return null;
                return (
                  <li key={i.key} className="flex gap-4 py-5">
                    <img src={`/cakes/${cake.slug}-sm.webp`} alt="" className="h-24 w-20 flex-none rounded-2xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <div className="flex justify-between gap-2">
                        <Link href={`/cakes/${cake.slug}`} onClick={() => setOpen(false)} className="font-bold leading-snug hover:underline">
                          {cake.name}
                        </Link>
                        <button type="button" onClick={() => remove(i.key)} className="text-xs font-semibold text-muted underline-offset-2 hover:underline">
                          Remove
                        </button>
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        {i.size} · {i.flavour}
                      </p>
                      {i.message && <p className="mt-1 text-sm italic text-ink/80">“{i.message}”</p>}
                      {i.extras.length > 0 && (
                        <p className="mt-1 text-xs text-muted">+ {i.extras.map((x) => extras.find((e) => e.id === x)?.label).join(", ")}</p>
                      )}
                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center gap-1 rounded-full border border-ink/15 p-1">
                          <button type="button" className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink/5" aria-label="One less" onClick={() => setQty(i.key, i.qty - 1)}>
                            <MinusIcon className="h-4 w-4" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold">{i.qty}</span>
                          <button type="button" className="grid h-7 w-7 place-items-center rounded-full hover:bg-ink/5" aria-label="One more" onClick={() => setQty(i.key, i.qty + 1)}>
                            <PlusIcon className="h-4 w-4" />
                          </button>
                        </div>
                        <span className="font-extrabold">{rupees(unitPrice(i) * i.qty)}</span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="border-t border-ink/10 px-6 pb-6 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="text-2xl font-extrabold tracking-tight">{rupees(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-muted">Delivery is added at checkout. Pay on delivery or by bank transfer.</p>
              <Link href="/checkout" className="btn btn-berry mt-4 w-full" onClick={() => setOpen(false)}>
                Checkout
              </Link>
              <button type="button" className="mt-2 w-full py-2 text-sm font-semibold text-muted hover:text-ink" onClick={() => setOpen(false)}>
                Keep browsing
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
