"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { cakeBySlug, extras as extraList } from "@/data/cakes";

export type CartItem = {
  /** Same cake with the same choices stacks into one line. */
  key: string;
  slug: string;
  size: string;
  flavour: string;
  message: string;
  extras: string[];
  qty: number;
};

type NewItem = Omit<CartItem, "key" | "qty"> & { qty?: number };

type Cart = {
  items: CartItem[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: NewItem) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<Cart | null>(null);
const STORAGE = "cakekavi-cart";

/** Price of one unit of a line: the chosen size plus any extras. */
export function unitPrice(item: Pick<CartItem, "slug" | "size" | "extras">) {
  const cake = cakeBySlug(item.slug);
  const size = cake?.sizes.find((s) => s.label === item.size) ?? cake?.sizes[0];
  const add = item.extras.reduce((sum, id) => sum + (extraList.find((e) => e.id === id)?.price ?? 0), 0);
  return (size?.price ?? 0) + add;
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Restore the basket after hydration, so the server HTML and the first
  // client render agree.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage once on mount
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(STORAGE, JSON.stringify(items));
  }, [items, loaded]);

  const add = useCallback((n: NewItem) => {
    const key = [n.slug, n.size, n.flavour, n.message.trim(), [...n.extras].sort().join("+")].join("|");
    setItems((list) => {
      const hit = list.find((i) => i.key === key);
      if (hit) return list.map((i) => (i.key === key ? { ...i, qty: Math.min(9, i.qty + (n.qty ?? 1)) } : i));
      return [...list, { ...n, message: n.message.trim(), key, qty: n.qty ?? 1 }];
    });
    setOpen(true);
  }, []);

  const setQty = useCallback(
    (key: string, qty: number) =>
      setItems((list) => list.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(9, qty)) } : i))),
    [],
  );
  const remove = useCallback((key: string) => setItems((list) => list.filter((i) => i.key !== key)), []);
  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Cart>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + unitPrice(i) * i.qty, 0),
      open,
      setOpen,
      add,
      setQty,
      remove,
      clear,
    }),
    [items, open, add, setQty, remove, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside CartProvider");
  return c;
}
