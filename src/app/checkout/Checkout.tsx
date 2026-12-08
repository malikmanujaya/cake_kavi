"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cakeBySlug, deliveryZones, extras, rupees } from "@/data/cakes";
import { unitPrice, useCart } from "@/lib/cart";
import { waLink } from "@/data/shop";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";

const slots = ["9am – 12pm", "12pm – 3pm", "3pm – 6pm", "6pm – 8pm"];
const PICKUP = "Pick up from the bakery";

/** yyyy-mm-dd in local time. */
const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const nice = (s: string) =>
  new Date(s + "T12:00").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });

export default function Checkout() {
  const { items, subtotal, clear, setOpen } = useCart();
  const [district, setDistrict] = useState("Colombo");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState(slots[2]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pay, setPay] = useState<"Cash on delivery" | "Bank transfer">("Cash on delivery");
  const [note, setNote] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState<{ id: string; link: string } | null>(null);

  const zone = deliveryZones.find((z) => z.district === district)!;
  const pickup = district === PICKUP;
  const total = subtotal + zone.fee;

  // Earliest date: the longest notice in the basket. Same-day only before 11am.
  const minDate = useMemo(() => {
    const notice = Math.max(0, ...items.map((i) => cakeBySlug(i.slug)?.noticeDays ?? 1));
    const d = new Date();
    let days = notice;
    if (notice === 0 && d.getHours() >= 11) days = 1;
    if (!pickup && zone.note.startsWith("Two days")) days = Math.max(days, 2);
    if (!pickup && zone.note === "Next day") days = Math.max(days, 1);
    d.setDate(d.getDate() + days);
    return iso(d);
  }, [items, pickup, zone]);

  const phoneOk = /^(?:\+?94|0)?7\d{8}$/.test(phone.replace(/[\s-]/g, ""));
  const errors = {
    name: !name.trim() && "Please add your name",
    phone: !phoneOk && "Please add a mobile number like 077 123 4567",
    address: !pickup && !address.trim() && "Please add a delivery address",
    date: (!date || date < minDate) && `Earliest date is ${nice(minDate)}`,
  };
  const valid = !Object.values(errors).some(Boolean);

  if (sent) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center">
        <span className="grid h-20 w-20 place-items-center rounded-full bg-[#25d366] text-white">
          <CheckIcon className="h-10 w-10" />
        </span>
        <h1 className="display mt-8 text-[clamp(3rem,8vw,5rem)]">Order written!</h1>
        <p className="mt-4 text-lg text-muted">
          Order <b className="text-ink">{sent.id}</b> opened in WhatsApp. Press send there, and we&apos;ll confirm it within a few minutes.
        </p>
        <a href={sent.link} target="_blank" rel="noopener" className="btn btn-wa mt-8">
          <WhatsAppIcon className="h-5 w-5" /> Open WhatsApp again
        </a>
        <Link href="/shop" className="mt-4 font-bold text-muted hover:text-ink">
          Back to the shop
        </Link>
      </div>
    );
  }

  if (!items.length) {
    return (
      <div className="mx-auto max-w-xl px-5 py-28 text-center">
        <h1 className="display text-[clamp(3rem,8vw,5rem)]">Your basket is empty</h1>
        <p className="mt-4 text-lg text-muted">Pick a cake first, then come back here to choose a delivery time.</p>
        <Link href="/shop" className="btn btn-ink mt-8">
          Browse cakes <ArrowIcon className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTried(true);
    if (!valid) {
      document.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    const now = new Date();
    const id = `CK-${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}-${Math.floor(1000 + Math.random() * 9000)}`;
    const lines = [
      `🎂 *New CakeKavi order* ${id}`,
      "_(demo order from the CakeKavi website)_",
      "",
      ...items.flatMap((i) => {
        const c = cakeBySlug(i.slug)!;
        const out = [`${i.qty}× *${c.name}* · ${i.size} · ${i.flavour}`];
        if (i.message) out.push(`   Message: “${i.message}”`);
        if (i.extras.length) out.push(`   + ${i.extras.map((x) => extras.find((e) => e.id === x)?.label).join(", ")}`);
        out.push(`   ${rupees(unitPrice(i) * i.qty)}`);
        return out;
      }),
      "",
      `Subtotal: ${rupees(subtotal)}`,
      `${pickup ? "Pick-up" : `Delivery (${district})`}: ${zone.fee ? rupees(zone.fee) : "Free"}`,
      `*Total: ${rupees(total)}*`,
      "",
      `📅 ${pickup ? "Pick-up" : "Delivery"}: ${nice(date)}, ${slot}`,
      `👤 ${name.trim()}`,
      `📞 ${phone.trim()}`,
      ...(pickup ? [] : [`📍 ${address.trim()}`]),
      `💳 ${pay}`,
      ...(note.trim() ? [`📝 ${note.trim()}`] : []),
    ];
    const link = waLink(lines.join("\n"));
    window.open(link, "_blank", "noopener");
    setSent({ id, link });
    setOpen(false);
    clear();
    window.scrollTo({ top: 0 });
  };

  const err = (k: keyof typeof errors) =>
    tried && errors[k] ? <p className="mt-1.5 text-sm font-semibold text-berry-deep">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} noValidate className="mx-auto grid max-w-[1240px] gap-8 px-5 py-12 md:px-[58px] lg:grid-cols-[1.35fr_1fr] lg:py-16">
      <div className="space-y-6">
        <h1 className="display text-[clamp(3rem,7vw,5.5rem)]">Checkout</h1>

        <section className="rounded-[28px] bg-white p-6 md:p-8">
          <h2 className="text-xl font-extrabold">1. Delivery</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="district" className="label">District</label>
              <select id="district" className="field" value={district} onChange={(e) => setDistrict(e.target.value)}>
                {deliveryZones.map((z) => (
                  <option key={z.district} value={z.district}>
                    {z.district} · {z.fee ? rupees(z.fee) : "Free"}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-sm text-muted">{zone.note}</p>
            </div>
            <div>
              <label htmlFor="date" className="label">Date</label>
              <input id="date" type="date" className="field" min={minDate} value={date} onChange={(e) => setDate(e.target.value)} aria-invalid={tried && !!errors.date} />
              {err("date")}
            </div>
            <div>
              <span className="label">Time</span>
              <div className="grid grid-cols-2 gap-2">
                {slots.map((s) => (
                  <button key={s} type="button" className={`chip justify-center ${slot === s ? "on" : ""}`} aria-pressed={slot === s} onClick={() => setSlot(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {!pickup && (
              <div className="md:col-span-2">
                <label htmlFor="address" className="label">Address</label>
                <textarea id="address" className="field" placeholder="House number, street, city" value={address} onChange={(e) => setAddress(e.target.value)} aria-invalid={tried && !!errors.address} />
                {err("address")}
              </div>
            )}
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-6 md:p-8">
          <h2 className="text-xl font-extrabold">2. Your details</h2>
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input id="name" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={tried && !!errors.name} />
              {err("name")}
            </div>
            <div>
              <label htmlFor="phone" className="label">Mobile</label>
              <input id="phone" className="field" type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" value={phone} onChange={(e) => setPhone(e.target.value)} aria-invalid={tried && !!errors.phone} />
              {err("phone")}
            </div>
            <div className="md:col-span-2">
              <label htmlFor="note" className="label">
                Note for the baker <span className="font-medium text-muted">(optional)</span>
              </label>
              <input id="note" className="field" placeholder="It's a surprise, please call my sister on arrival" value={note} onChange={(e) => setNote(e.target.value)} />
            </div>
          </div>
        </section>

        <section className="rounded-[28px] bg-white p-6 md:p-8">
          <h2 className="text-xl font-extrabold">3. Payment</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2" role="radiogroup">
            {(
              [
                ["Cash on delivery", "Pay the driver in cash when the cake arrives."],
                ["Bank transfer", "We send our bank details on WhatsApp after confirming."],
              ] as const
            ).map(([p, d]) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={pay === p}
                onClick={() => setPay(p)}
                className={`rounded-[20px] border-2 p-5 text-left transition ${pay === p ? "border-ink bg-ink text-cream" : "border-ink/12 hover:border-ink/40"}`}
              >
                <span className="block font-extrabold">{p}</span>
                <span className={`mt-1 block text-sm ${pay === p ? "text-cream/70" : "text-muted"}`}>{d}</span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[28px] bg-ink p-6 text-cream md:p-8">
          <h2 className="text-xl font-extrabold">Your order</h2>
          <ul className="mt-5 space-y-4">
            {items.map((i) => {
              const c = cakeBySlug(i.slug)!;
              return (
                <li key={i.key} className="flex gap-4">
                  <img src={`/cakes/${c.slug}-sm.webp`} alt="" className="h-16 w-14 flex-none rounded-xl object-cover" />
                  <div className="min-w-0 flex-1 text-sm">
                    <p className="font-bold">
                      {i.qty}× {c.name}
                    </p>
                    <p className="text-cream/60">
                      {i.size} · {i.flavour}
                    </p>
                    {i.message && <p className="italic text-cream/70">“{i.message}”</p>}
                  </div>
                  <p className="text-sm font-bold">{rupees(unitPrice(i) * i.qty)}</p>
                </li>
              );
            })}
          </ul>
          <dl className="mt-6 space-y-2 border-t border-cream/15 pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-cream/70">Subtotal</dt>
              <dd className="font-bold">{rupees(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cream/70">{pickup ? "Pick-up" : `Delivery · ${district}`}</dt>
              <dd className="font-bold">{zone.fee ? rupees(zone.fee) : "Free"}</dd>
            </div>
            <div className="flex items-baseline justify-between pt-3">
              <dt className="text-base font-bold">Total</dt>
              <dd className="text-3xl font-extrabold tracking-tight">{rupees(total)}</dd>
            </div>
          </dl>
          <button type="submit" className="btn btn-wa mt-6 w-full text-base">
            <WhatsAppIcon className="h-5 w-5" /> Send order on WhatsApp
          </button>
          <p className="mt-4 text-center text-xs text-cream/60">
            Your order opens in WhatsApp, already written out. Nothing is charged online.
          </p>
        </div>
      </aside>
    </form>
  );
}
