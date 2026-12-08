import type { Metadata } from "next";
import Checkout from "./Checkout";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Choose delivery, pick a time and send your cake order on WhatsApp. Pay on delivery.",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-paper pt-[72px]">
      <Checkout />
    </main>
  );
}
