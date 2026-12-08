"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { BagIcon, CakeMark, CloseIcon, MenuIcon } from "./icons";
import { shop } from "@/data/shop";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/shop?c=birthday", label: "Birthday" },
  { href: "/shop?c=wedding", label: "Wedding" },
  { href: "/custom", label: "Custom cakes" },
  { href: "/#delivery", label: "Delivery" },
];

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <CakeMark className="h-[1.6em] w-[1.6em]" />
      <span className="font-script text-[1.75em] leading-none" style={{ transform: "rotate(-4deg)" }}>
        CakeKavi
      </span>
    </span>
  );
}

export default function Header() {
  const path = usePathname();
  const onHero = path === "/";
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menu ? "hidden" : "";
  }, [menu]);

  // On the home page the header floats over the coloured hero, then turns
  // solid once the hero has scrolled away.
  const solid = !onHero || scrolled;

  return (
    <>
      <header
        className={`site-header fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,color] duration-300 ${
          solid ? "bg-cream/90 text-ink shadow-[0_1px_0_rgb(42_23_29/0.08)] backdrop-blur-md" : "text-white"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-[58px]">
          <Link href="/" aria-label={`${shop.name} home`} className="text-[15px] md:text-[17px]">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-9 text-[16px] font-semibold lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:scale-x-0 after:bg-current after:transition-transform hover:after:scale-x-100">
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/custom"
              className={`hidden h-10 items-center rounded-full px-4 text-sm font-bold md:inline-flex ${
                solid ? "bg-ink text-cream" : "bg-white/20 text-white ring-1 ring-white/60"
              }`}
            >
              Design your cake
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Basket, ${count} item${count === 1 ? "" : "s"}`}
              className={`relative grid h-11 w-11 place-items-center rounded-full ${
                solid ? "bg-ink text-cream" : "bg-white text-[color:var(--hc,#9e3a50)]"
              }`}
            >
              <BagIcon className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-butter px-1 text-[11px] font-extrabold text-ink">
                  {count}
                </span>
              )}
            </button>
            <button
              type="button"
              className={`grid h-11 w-11 place-items-center rounded-full lg:hidden ${solid ? "bg-ink/5" : "bg-white/20"}`}
              aria-label="Open menu"
              aria-expanded={menu}
              onClick={() => setMenu(true)}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fade-enter fixed inset-0 z-50 flex flex-col bg-berry px-6 pb-10 pt-5 text-white" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="flex items-center justify-between">
            <Logo className="text-[15px]" />
            <button type="button" className="grid h-11 w-11 place-items-center rounded-full bg-white/20" aria-label="Close menu" onClick={() => setMenu(false)}>
              <CloseIcon className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-12 flex flex-col gap-2">
            {[{ href: "/", label: "Home" }, ...nav].map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setMenu(false)}
                className="display reveal in text-[clamp(3rem,15vw,5rem)]"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <p className="si mt-auto text-lg opacity-85">{shop.taglineSi}</p>
        </div>
      )}
    </>
  );
}
