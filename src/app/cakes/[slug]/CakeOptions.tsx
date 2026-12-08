"use client";

import { useState } from "react";
import { cakeBySlug, extras, rupees } from "@/data/cakes";
import { unitPrice, useCart } from "@/lib/cart";
import { waLink } from "@/data/shop";
import { BagIcon, CheckIcon, MinusIcon, PlusIcon, WhatsAppIcon } from "@/components/icons";

const MAX_MSG = 32;

export default function CakeOptions({ slug }: { slug: string }) {
  const cake = cakeBySlug(slug)!;
  const { add } = useCart();
  const [size, setSize] = useState(cake.sizes[0].label);
  const [flavour, setFlavour] = useState(cake.flavours[0]);
  const [message, setMessage] = useState("");
  const [chosen, setChosen] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const price = unitPrice({ slug, size, extras: chosen }) * qty;
  const notice =
    cake.noticeDays === 0 ? "Same day if you order before 11am" : cake.noticeDays === 1 ? "Order a day ahead" : `Order ${cake.noticeDays} days ahead`;

  const toggle = (id: string) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  return (
    <div className="mt-10 space-y-8">
      <fieldset>
        <legend className="label">Size</legend>
        <div className="grid gap-3 sm:grid-cols-3" role="radiogroup">
          {cake.sizes.map((s) => (
            <button
              key={s.label}
              type="button"
              role="radio"
              aria-checked={size === s.label}
              onClick={() => setSize(s.label)}
              className={`rounded-[20px] border-2 p-4 text-left transition ${
                size === s.label ? "border-ink bg-ink text-cream" : "border-ink/12 bg-white hover:border-ink/40"
              }`}
            >
              <span className="block font-extrabold">{s.label}</span>
              <span className={`block text-sm ${size === s.label ? "text-cream/70" : "text-muted"}`}>Serves {s.serves}</span>
              <span className="mt-2 block font-bold">{rupees(s.price)}</span>
            </button>
          ))}
        </div>
      </fieldset>

      {cake.flavours.length > 1 && (
        <fieldset>
          <legend className="label">Sponge</legend>
          <div className="flex flex-wrap gap-2">
            {cake.flavours.map((f) => (
              <button key={f} type="button" className="chip" aria-pressed={flavour === f} onClick={() => setFlavour(f)}>
                {f}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {cake.message && (
        <div>
          <label htmlFor="msg" className="label">
            Message on the cake <span className="font-medium text-muted">(free)</span>
          </label>
          <div className="relative">
            <input
              id="msg"
              className="field pr-16"
              maxLength={MAX_MSG}
              placeholder="Happy Birthday Amma"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-muted">
              {message.length}/{MAX_MSG}
            </span>
          </div>
        </div>
      )}

      <fieldset>
        <legend className="label">Extras</legend>
        <div className="grid gap-2 sm:grid-cols-3">
          {extras.map((x) => {
            const on = chosen.includes(x.id);
            return (
              <button
                key={x.id}
                type="button"
                role="checkbox"
                aria-checked={on}
                onClick={() => toggle(x.id)}
                className={`flex items-center gap-3 rounded-[16px] border-2 px-4 py-3 text-left text-sm transition ${
                  on ? "border-berry bg-berry/8" : "border-ink/12 bg-white hover:border-ink/40"
                }`}
              >
                <span className={`grid h-5 w-5 flex-none place-items-center rounded-md border-2 ${on ? "border-berry bg-berry text-white" : "border-ink/25"}`}>
                  {on && <CheckIcon className="h-3.5 w-3.5" />}
                </span>
                <span>
                  <span className="block font-bold">{x.label}</span>
                  <span className="text-muted">+ {rupees(x.price)}</span>
                </span>
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="rounded-[28px] bg-paper p-5 md:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1 rounded-full bg-white p-1.5">
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5" aria-label="One less" onClick={() => setQty((q) => Math.max(1, q - 1))}>
              <MinusIcon className="h-5 w-5" />
            </button>
            <span className="w-8 text-center text-lg font-extrabold" aria-live="polite">{qty}</span>
            <button type="button" className="grid h-10 w-10 place-items-center rounded-full hover:bg-ink/5" aria-label="One more" onClick={() => setQty((q) => Math.min(9, q + 1))}>
              <PlusIcon className="h-5 w-5" />
            </button>
          </div>
          <p className="ml-auto text-right">
            <span className="block text-sm font-semibold text-muted">Total</span>
            <span className="text-3xl font-extrabold tracking-tight">{rupees(price)}</span>
          </p>
        </div>
        <button
          type="button"
          disabled={cake.soldOut}
          className="btn btn-berry mt-5 w-full text-base"
          onClick={() => {
            add({ slug, size, flavour, message, extras: chosen, qty });
            setAdded(true);
            window.setTimeout(() => setAdded(false), 2200);
          }}
        >
          {cake.soldOut ? (
            "Sold out today"
          ) : added ? (
            <>
              <CheckIcon className="h-5 w-5" /> Added to basket
            </>
          ) : (
            <>
              <BagIcon className="h-5 w-5" /> Add to basket
            </>
          )}
        </button>
        <a
          href={waLink(`Hi CakeKavi! Is the ${cake.name} (${size}) available for my date?`)}
          target="_blank"
          rel="noopener"
          className="mt-3 flex items-center justify-center gap-2 py-2 text-sm font-bold text-ink/80 hover:text-ink"
        >
          <WhatsAppIcon className="h-4 w-4 text-[#1faa52]" /> Ask about this cake
        </a>
        <p className="mt-3 border-t border-ink/10 pt-4 text-center text-sm font-semibold text-muted">
          {cake.soldOut ? "Back tomorrow. Message us to reserve one." : `${notice} · Cash on delivery`}
        </p>
      </div>
    </div>
  );
}
