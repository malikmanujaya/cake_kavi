import Link from "next/link";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { ArrowIcon, CheckIcon, WhatsAppIcon } from "@/components/icons";
import { cakeBySlug, cakes, categories, deliveryZones, reviews, rupees } from "@/data/cakes";
import { shop, waLink } from "@/data/shop";

const occasionLook: Record<string, { bg: string; img: string; fg?: string }> = {
  birthday: { bg: "#F7D6DC", img: "strawberry-drip" },
  wedding: { bg: "#F3E7DA", img: "blush-three-tier" },
  anniversary: { bg: "#ECE6FA", img: "macaron-dream" },
  kids: { bg: "#D8F1EE", img: "mint-confetti" },
  chocolate: { bg: "#EAD3C3", img: "black-forest" },
  cupcakes: { bg: "#FFF1CF", img: "cherry-cupcakes" },
};

const favourites = ["chocolate-crown", "cherry-blossom", "black-forest", "rainbow-slice", "macaron-dream", "strawberry-naked", "ice-cream-cone", "meringue-crown"]
  .map((s) => cakeBySlug(s)!);

const steps = [
  { n: "01", t: "Pick your cake", d: "Choose a size and flavour. Every cake shows how many people it serves." },
  { n: "02", t: "Make it yours", d: "Add a name or message, candles, a card, or ask for it egg-free." },
  { n: "03", t: "Send on WhatsApp", d: "Your order arrives in our chat, already written out. We confirm in minutes." },
  { n: "04", t: "Pay at the door", d: "Cash on delivery or bank transfer. Same day in Colombo before 11am." },
];

const faqs = [
  {
    q: "How early should I order?",
    a: "Classic birthday cakes and cupcakes can be made the same day if you order before 11am. Most decorated cakes need one or two days, and wedding cakes about two weeks. Each cake shows its notice time.",
  },
  {
    q: "Can you make it egg-free?",
    a: "Yes. Most of our cakes can be baked egg-free for Rs. 600 extra. Tick “Make it egg-free” when you add the cake.",
  },
  {
    q: "How do I pay?",
    a: "Cash on delivery, or by bank transfer once we confirm your order on WhatsApp. For wedding cakes we ask for a 50% advance.",
  },
  {
    q: "Can you copy a cake from a photo?",
    a: "Send the photo with a custom cake request. We'll reply with a sketch and a price before we bake anything.",
  },
  {
    q: "Do you deliver outside Colombo?",
    a: "Yes, to Gampaha, Kalutara, Kandy, Galle and Kurunegala in a chilled van. Charges are listed below and added at checkout.",
  },
];

const chat = [
  "🎂 *New CakeKavi order*",
  "1× Chocolate Strawberry Crown · 1.5 kg",
  "   Message: “Happy 60th Thaththi”",
  "   + Candles & topper",
  "Delivery: Colombo · Sat, 3pm–6pm",
  "*Total: Rs. 10,250* · Cash on delivery",
];

export default function Home() {
  return (
    <main>
      <Hero />

      {/* Marquee */}
      <div className="overflow-hidden bg-ink py-5 text-cream" aria-hidden>
        <div className="marquee">
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {["Birthday", "Wedding", "Anniversary", "Cupcakes", "Egg-free", "Same day in Colombo", "Cash on delivery", "Custom designs"].map((w) => (
                <span key={w} className="display flex items-center text-[clamp(2rem,4vw,3.4rem)]">
                  <span className="px-7">{w}</span>
                  <svg viewBox="0 0 20 20" className="h-6 w-6 text-butter"><path fill="currentColor" d="M10 0l2.6 7.4L20 10l-7.4 2.6L10 20l-2.6-7.4L0 10l7.4-2.6z" /></svg>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Occasions */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-[58px] md:py-32">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-berry">Shop by occasion</p>
            <h2 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)]">
              Which story
              <br />
              are you telling?
            </h2>
          </div>
          <p className="si max-w-sm text-lg text-muted">
            උපන්දිනයක්ද, මංගලයක්ද? ඔබේ දවසට ගැළපෙන කේක් එක මෙතැනින් තෝරන්න.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {categories.map((c, i) => {
            const look = occasionLook[c.id];
            const n = cakes.filter((k) => k.categories.includes(c.id)).length;
            return (
              <Reveal key={c.id} delay={i * 70}>
                <Link
                  href={`/shop?c=${c.id}`}
                  className="group relative flex aspect-[4/5] flex-col overflow-hidden rounded-[32px] p-5 md:aspect-[5/4] md:p-8"
                  style={{ background: look.bg }}
                >
                  <span className="relative z-10 flex items-center justify-between text-sm font-bold">
                    <span className="si">{c.si}</span>
                    <span className="rounded-full bg-white/70 px-3 py-1">{n} cakes</span>
                  </span>
                  <span className="display relative z-10 mt-2 max-w-[8ch] text-[clamp(1.9rem,4vw,3.6rem)]">{c.label}</span>
                  <span className="absolute -bottom-[14%] -right-[10%] aspect-square w-[72%] overflow-hidden rounded-full shadow-[0_30px_60px_-20px_rgb(42_23_29/.45)] transition-transform duration-700 [transition-timing-function:cubic-bezier(.2,.75,.25,1)] group-hover:-translate-y-3 group-hover:-rotate-6 md:w-[52%]">
                    <img src={`/cakes/${look.img}-sm.webp`} alt="" loading="lazy" className="h-full w-full object-cover" />
                  </span>
                  <span className="relative z-10 mt-auto grid h-11 w-11 place-items-center rounded-full bg-ink text-cream transition group-hover:bg-berry">
                    <ArrowIcon className="h-5 w-5" />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Favourites */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-5 md:px-[58px]">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-berry">This week&apos;s favourites</p>
              <h2 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)]">Fresh from the oven</h2>
            </div>
            <Link href="/shop" className="btn btn-ink">
              See all {cakes.length} cakes <ArrowIcon className="h-5 w-5" />
            </Link>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
            {favourites.map((c, i) => (
              <Reveal key={c.slug} delay={(i % 4) * 80}>
                <ProductCard cake={c} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="relative overflow-hidden bg-butter-soft py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-16 px-5 md:px-[58px] lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow text-cocoa">How ordering works</p>
              <h2 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)]">
                Four steps.
                <br />
                Zero phone tag.
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {steps.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 90}>
                  <span className="display block text-6xl text-transparent [-webkit-text-stroke:2px_var(--color-cocoa)]">{s.n}</span>
                  <h3 className="mt-3 text-xl font-extrabold tracking-tight">{s.t}</h3>
                  <p className="mt-2 text-muted">{s.d}</p>
                </Reveal>
              ))}
            </ol>
          </div>

          {/* What the bakery receives */}
          <Reveal delay={150} className="mx-auto w-full max-w-[420px]">
            <div className="rotate-[2deg] rounded-[44px] bg-ink p-3 shadow-[0_40px_80px_-30px_rgb(42_23_29/.6)]">
              <div className="overflow-hidden rounded-[34px] bg-[#efe7dd]">
                <div className="flex items-center gap-3 bg-[#075e54] px-5 py-4 text-white">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/15 font-script text-lg">CK</span>
                  <div>
                    <p className="font-bold leading-tight">CakeKavi</p>
                    <p className="text-xs opacity-75">online</p>
                  </div>
                </div>
                <div className="space-y-3 p-5 text-[14px]">
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-3.5 shadow-sm">
                    {chat.map((l, i) => (
                      <p key={i} className={`${l.startsWith("*") || l.includes("*") ? "font-bold" : ""} ${l.startsWith("   ") ? "pl-3 text-ink/75" : ""}`}>
                        {l.replace(/\*/g, "")}
                      </p>
                    ))}
                    <p className="mt-1 text-right text-[11px] text-ink/50">10:42 ✓✓</p>
                  </div>
                  <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-white p-3.5 shadow-sm">
                    <p>Thank you! 🎉 Confirmed for Saturday. We&apos;ll send a photo before it leaves the bakery.</p>
                    <p className="mt-1 text-right text-[11px] text-ink/50">10:44</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-sm font-semibold text-muted">The order the bakery receives, written out for you</p>
          </Reveal>
        </div>
      </section>

      {/* Custom cake */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-[58px] md:py-32">
        <div className="relative overflow-hidden rounded-[40px] bg-lilac px-6 py-14 text-white md:px-16 md:py-20">
          <span className="sprinkles" />
          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <p className="eyebrow">Design your own</p>
              <h2 className="display mt-4 text-[clamp(3.2rem,8vw,7.5rem)]">
                Your idea.
                <br />
                Our oven.
              </h2>
              <p className="mt-6 max-w-md text-lg text-white/85">
                A cartoon character, a company logo, a cake that looks like your dog. Send a photo or describe it, and we&apos;ll reply with a sketch and a price before we bake.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/custom" className="btn bg-white text-lilac">
                  Start a custom cake <ArrowIcon className="h-5 w-5" />
                </Link>
                <a href={waLink("Hi CakeKavi! I'd like a custom cake. Here's my idea:")} target="_blank" rel="noopener" className="btn btn-line">
                  <WhatsAppIcon className="h-5 w-5" /> Send a photo
                </a>
              </div>
            </Reveal>
            <div className="relative mx-auto h-[340px] w-full max-w-[460px] md:h-[420px]">
              {[
                { s: "ice-cream-cone", c: "left-0 top-6 w-[52%] -rotate-6" },
                { s: "blush-three-tier", c: "right-0 top-0 w-[50%] rotate-[5deg]" },
                { s: "chocolate-rose", c: "left-[24%] bottom-0 w-[50%] rotate-[-2deg] z-10" },
              ].map((p, i) => (
                <Reveal key={p.s} delay={200 + i * 120} className={`absolute ${p.c}`}>
                  <img src={`/cakes/${p.s}-sm.webp`} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[24px] border-[6px] border-white object-cover shadow-[0_30px_50px_-20px_rgb(42_23_29/.5)]" />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Delivery */}
      <section id="delivery" className="scroll-mt-20 bg-mint-soft py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-14 px-5 md:px-[58px] lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="eyebrow text-mint">Delivery</p>
            <h2 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)]">
              At your door,
              <br />
              still perfect.
            </h2>
            <p className="mt-6 max-w-md text-lg text-muted">
              Cakes travel in chilled boxes, upright, with a driver who has done this a thousand times. Order before 11am for same-day delivery in Colombo.
            </p>
            <ul className="mt-8 space-y-3">
              {["Photo of your cake before it leaves", "Live location from the driver", "Cash on delivery accepted"].map((t) => (
                <li key={t} className="flex items-center gap-3 font-semibold">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-mint text-white">
                    <CheckIcon className="h-4 w-4" />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={120}>
            <div className="overflow-hidden rounded-[32px] bg-white shadow-[0_30px_60px_-35px_rgb(42_23_29/.35)]">
              {deliveryZones.map((z, i) => (
                <div key={z.district} className={`flex items-center justify-between gap-4 px-6 py-5 md:px-8 ${i ? "border-t border-ink/8" : ""}`}>
                  <div>
                    <p className="text-lg font-bold">{z.district}</p>
                    <p className="text-sm text-muted">{z.note}</p>
                  </div>
                  <p className="text-lg font-extrabold">{z.fee ? rupees(z.fee) : "Free"}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-[58px] md:py-32">
        <Reveal className="text-center">
          <p className="eyebrow justify-center text-berry">Sweet words</p>
          <h2 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)]">Stories they told</h2>
        </Reveal>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 100}>
              <figure
                className="h-full rounded-[28px] p-8 transition-transform duration-500 hover:rotate-0"
                style={{ background: ["#F7D6DC", "#ECE6FA", "#D8F1EE"][i], transform: `rotate(${[-1.5, 1, -0.8][i]}deg)` }}
              >
                <p className="text-butter-soft" aria-hidden>
                  <span className="text-xl tracking-[.2em] text-cocoa">★★★★★</span>
                </p>
                <blockquote className="mt-4 text-lg font-semibold leading-relaxed">“{r.text}”</blockquote>
                <figcaption className="mt-6 text-sm font-bold">
                  {r.name} <span className="font-medium text-muted">· {r.place}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-24 md:py-32">
        <div className="mx-auto grid max-w-[1440px] gap-12 px-5 md:px-[58px] lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <p className="eyebrow text-berry">Questions</p>
            <h2 className="display mt-4 text-[clamp(3rem,7vw,6.5rem)]">Before you order</h2>
            <p className="mt-6 max-w-sm text-lg text-muted">Anything else? Message us on WhatsApp. A real person replies, usually within ten minutes.</p>
            <a href={waLink("Hi CakeKavi! I have a question:")} target="_blank" rel="noopener" className="btn btn-wa mt-8">
              <WhatsAppIcon className="h-5 w-5" /> Ask on WhatsApp
            </a>
          </Reveal>
          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 60}>
                <details className="group py-6">
                  <summary className="flex items-center justify-between gap-6 text-lg font-bold md:text-xl">
                    {f.q}
                    <span className="plus grid h-9 w-9 flex-none place-items-center rounded-full bg-ink text-cream">+</span>
                  </summary>
                  <p className="mt-4 max-w-2xl text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing band */}
      <section className="relative overflow-hidden bg-berry py-24 text-center text-white md:py-32">
        <span className="sprinkles" />
        <Reveal className="relative mx-auto max-w-4xl px-5">
          <p className="si text-xl text-white/85">{shop.taglineSi}</p>
          <h2 className="display mt-5 text-[clamp(3.4rem,9vw,8.5rem)]">What&apos;s your story?</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/shop" className="btn bg-white text-berry-deep">
              Shop all cakes <ArrowIcon className="h-5 w-5" />
            </Link>
            <Link href="/custom" className="btn btn-line">
              Design your own
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
