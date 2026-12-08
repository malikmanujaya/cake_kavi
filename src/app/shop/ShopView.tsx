"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { type Category, cakes, categories } from "@/data/cakes";

type Sort = "popular" | "low" | "high";

const headings: Record<string, { title: string; note: string }> = {
  all: { title: "All cakes", note: "Every cake we bake, ready to order." },
  birthday: { title: "Birthday", note: "Names, numbers and a lot of sprinkles." },
  wedding: { title: "Wedding & Engagement", note: "Tiered cakes with venue set-up and a tasting box." },
  anniversary: { title: "Anniversary", note: "Fresh fruit, flowers and a little romance." },
  kids: { title: "Kids' party", note: "Bright, bold and sliced before the candles are out." },
  chocolate: { title: "Chocolate", note: "For people who only ever want chocolate." },
  cupcakes: { title: "Cupcakes", note: "Boxes and platters, made the same day." },
};

export default function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const c = params.get("c");
  const active: Category | "all" = categories.some((x) => x.id === c) ? (c as Category) : "all";
  const [sort, setSort] = useState<Sort>("popular");
  const [sameDay, setSameDay] = useState(false);

  const list = useMemo(() => {
    let l = cakes.filter((k) => active === "all" || k.categories.includes(active));
    if (sameDay) l = l.filter((k) => k.noticeDays === 0);
    if (sort === "low") l = [...l].sort((a, b) => a.sizes[0].price - b.sizes[0].price);
    if (sort === "high") l = [...l].sort((a, b) => b.sizes[0].price - a.sizes[0].price);
    if (sort === "popular") l = [...l].sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller) || Number(!!a.soldOut) - Number(!!b.soldOut));
    return l;
  }, [active, sort, sameDay]);

  const pick = (id: string) => router.replace(id === "all" ? "/shop" : `/shop?c=${id}`, { scroll: false });
  const h = headings[active];

  return (
    <div className="mx-auto max-w-[1440px] px-5 pb-28 pt-12 md:px-[58px] md:pt-16">
      <p className="eyebrow text-berry">The shop</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="display text-[clamp(3.4rem,9vw,8rem)]">{h.title}</h1>
        <p className="max-w-xs text-lg text-muted md:text-right">{h.note}</p>
      </div>

      <div className="sticky top-[72px] z-30 -mx-5 mt-10 border-y border-ink/10 bg-cream/90 px-5 py-3 backdrop-blur-md md:-mx-[58px] md:px-[58px]">
        <div className="flex items-center gap-3 overflow-x-auto [scrollbar-width:none]">
          <div className="flex gap-2" role="group" aria-label="Occasion">
            {[{ id: "all", label: "All" }, ...categories].map((x) => (
              <button key={x.id} type="button" className="chip" aria-pressed={active === x.id} onClick={() => pick(x.id)}>
                {x.label}
              </button>
            ))}
          </div>
          <span className="mx-1 h-6 w-px flex-none bg-ink/15" />
          <button type="button" className="chip" aria-pressed={sameDay} onClick={() => setSameDay((v) => !v)}>
            Same day
          </button>
          <label className="ml-auto flex flex-none items-center gap-2 pl-2 text-sm font-semibold">
            <span className="text-muted">Sort</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} className="h-10 rounded-full border border-ink/15 bg-white px-3 font-semibold">
              <option value="popular">Popular</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
          </label>
        </div>
      </div>

      <p className="mt-8 text-sm font-semibold text-muted" aria-live="polite">
        {list.length} cake{list.length === 1 ? "" : "s"}
      </p>
      {list.length ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {list.map((k, i) => (
            <ProductCard key={k.slug} cake={k} priority={i < 4} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-[28px] bg-paper p-12 text-center">
          <p className="text-lg font-bold">Nothing same-day in this section</p>
          <p className="mt-2 text-muted">Try another occasion, or order a day ahead.</p>
        </div>
      )}
    </div>
  );
}
