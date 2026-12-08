import Link from "next/link";
import { builder, shop, waLink } from "@/data/shop";
import { WhatsAppIcon } from "./icons";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-cream">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 md:px-[58px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-script text-4xl">{shop.name}</p>
            <p className="mt-3 max-w-xs text-cream/70">{shop.tagline}. Hand-made cakes for every chapter, baked to order in Nugegoda.</p>
            <a href={waLink("Hi CakeKavi! I'd like to order a cake.")} target="_blank" rel="noopener" className="btn btn-wa mt-6">
              <WhatsAppIcon className="h-5 w-5" /> Order on WhatsApp
            </a>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[.16em] text-cream/50">Shop</h3>
            <ul className="mt-4 space-y-2.5">
              <li><Link href="/shop?c=birthday" className="hover:text-butter">Birthday cakes</Link></li>
              <li><Link href="/shop?c=wedding" className="hover:text-butter">Wedding & engagement</Link></li>
              <li><Link href="/shop?c=kids" className="hover:text-butter">Kids&apos; parties</Link></li>
              <li><Link href="/shop?c=cupcakes" className="hover:text-butter">Cupcakes</Link></li>
              <li><Link href="/custom" className="hover:text-butter">Design your own</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[.16em] text-cream/50">Visit</h3>
            <p className="mt-4 text-cream/85">{shop.address}</p>
            <p className="mt-2 text-cream/85">{shop.hours}</p>
            <p className="mt-2 text-cream/85">{shop.phoneDisplay}</p>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[.16em] text-cream/50">Good to know</h3>
            <ul className="mt-4 space-y-2.5 text-cream/85">
              <li>Cash on delivery</li>
              <li>Bank transfer</li>
              <li>Egg-free on request</li>
              <li>Same day in Colombo</li>
            </ul>
          </div>
        </div>
      </div>

      <p aria-hidden className="display pointer-events-none select-none whitespace-nowrap text-center text-[23vw] leading-[.78] text-cream/[.06]">
        Cake Kavi
      </p>

      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-6 text-sm text-cream/55 md:flex-row md:items-center md:justify-between md:px-[58px]">
          <p>
            Demo shop. Cakes, prices and reviews are samples. Photos from Unsplash.
          </p>
          <p>
            Designed and built by{" "}
            <a href={builder.link} target="_blank" rel="noopener" className="font-bold text-cream underline-offset-4 hover:underline">
              CodeMithuru
            </a>
            . Want a shop like this? Message us.
          </p>
        </div>
      </div>
    </footer>
  );
}
