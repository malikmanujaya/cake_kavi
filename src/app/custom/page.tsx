import type { Metadata } from "next";
import CustomForm from "./CustomForm";

export const metadata: Metadata = {
  title: "Design your own cake",
  description: "Custom birthday, wedding and theme cakes. Send your idea or a photo and get a sketch and a price on WhatsApp.",
};

export default function CustomPage() {
  return (
    <main className="pt-[72px]">
      <section className="relative overflow-hidden bg-lilac text-white">
        <span className="sprinkles" />
        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:px-[58px] md:py-24 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow">Custom cakes</p>
            <h1 className="display mt-4 text-[clamp(3.6rem,10vw,9rem)]">
              Dream it.
              <br />
              We bake it.
            </h1>
          </div>
          <ol className="space-y-4 text-lg">
            {[
              "Tell us the occasion, size and the look you want.",
              "We send a sketch and a price on WhatsApp, usually the same day.",
              "Approve it, pay a 50% advance, and we start baking.",
            ].map((t, i) => (
              <li key={t} className="flex gap-4">
                <span className="display text-3xl text-butter">{i + 1}</span>
                <span className="text-white/90">{t}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CustomForm />
    </main>
  );
}
