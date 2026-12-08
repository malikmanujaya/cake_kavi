import type { Metadata } from "next";
import { Suspense } from "react";
import ShopView from "./ShopView";

export const metadata: Metadata = {
  title: "Shop cakes",
  description: "Birthday, wedding, anniversary and kids' party cakes, cupcakes and chocolate cakes. Prices in rupees, delivered across Colombo.",
};

export default function ShopPage() {
  return (
    <main className="min-h-screen pt-[72px]">
      <Suspense fallback={<div className="h-[70vh]" />}>
        <ShopView />
      </Suspense>
    </main>
  );
}
