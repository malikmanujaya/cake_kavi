import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { ArrowIcon } from "@/components/icons";
import { cakeBySlug, cakes, categories } from "@/data/cakes";
import CakeOptions from "./CakeOptions";

export function generateStaticParams() {
  return cakes.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cake = cakeBySlug(slug);
  if (!cake) return {};
  return {
    title: cake.name,
    description: `${cake.tagline} From Rs. ${cake.sizes[0].price.toLocaleString("en-LK")}. Delivered across Colombo.`,
    openGraph: { images: [`/cakes/${cake.slug}.webp`] },
  };
}

export default async function CakePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cake = cakeBySlug(slug);
  if (!cake) notFound();

  const related = cakes.filter((c) => c.slug !== cake.slug && c.categories.some((x) => cake.categories.includes(x))).slice(0, 4);
  const cat = categories.find((c) => c.id === cake.categories[0])!;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: cake.name,
    description: cake.description,
    image: `/cakes/${cake.slug}.webp`,
    brand: "CakeKavi",
    offers: cake.sizes.map((s) => ({
      "@type": "Offer",
      name: s.label,
      price: s.price,
      priceCurrency: "LKR",
      availability: cake.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    })),
  };

  return (
    <main className="pt-[72px]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1440px] px-5 pb-24 pt-8 md:px-[58px] md:pt-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-semibold text-muted">
          <Link href="/shop" className="hover:text-ink">Shop</Link>
          <span>/</span>
          <Link href={`/shop?c=${cat.id}`} className="hover:text-ink">{cat.label}</Link>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="relative overflow-hidden rounded-[36px] bg-paper">
              <img src={`/cakes/${cake.slug}.webp`} alt={cake.name} className="aspect-[4/5] w-full object-cover" />
              {cake.soldOut && (
                <span className="absolute left-5 top-5 rounded-full bg-ink px-4 py-1.5 text-sm font-bold text-cream">Sold out today</span>
              )}
            </div>
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              {cake.tags.map((t) => (
                <span key={t} className="rounded-full bg-paper px-3 py-1 text-sm font-semibold">{t}</span>
              ))}
            </div>
            <h1 className="display mt-5 text-[clamp(3rem,6vw,5.6rem)]">{cake.name}</h1>
            <p className="mt-4 text-xl font-semibold">{cake.tagline}</p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted">{cake.description}</p>
            <p className="mt-4 text-sm font-semibold text-muted">{cake.flavour}</p>

            <CakeOptions slug={cake.slug} />
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-28">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="display text-[clamp(2.6rem,5vw,4.5rem)]">You might also like</h2>
              <Link href={`/shop?c=${cat.id}`} className="inline-flex items-center gap-2 font-bold hover:text-berry">
                More {cat.label.toLowerCase()} <ArrowIcon className="h-5 w-5" />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6 lg:grid-cols-4">
              {related.map((c) => (
                <ProductCard key={c.slug} cake={c} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
