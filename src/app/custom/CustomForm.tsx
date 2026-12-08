"use client";

import { useState } from "react";
import { waLink } from "@/data/shop";
import { WhatsAppIcon } from "@/components/icons";

const occasions = ["Birthday", "Wedding", "Engagement", "Anniversary", "Baby shower", "Office event", "Other"];
const servings = ["Up to 10", "10–20", "20–40", "40–80", "80+"];
const budgets = ["Under Rs. 7,500", "Rs. 7,500 – 15,000", "Rs. 15,000 – 30,000", "Over Rs. 30,000"];
const looks = [
  { id: "Pastel & floral", bg: "#F7D6DC" },
  { id: "Bold & colourful", bg: "#FFD37A" },
  { id: "Minimal white", bg: "#F4EFE8" },
  { id: "Chocolate drip", bg: "#C99A7A" },
  { id: "Character / theme", bg: "#BFE6E1" },
  { id: "Gold & elegant", bg: "#E9D7A6" },
];

export default function CustomForm() {
  const [occasion, setOccasion] = useState("Birthday");
  const [serves, setServes] = useState("10–20");
  const [look, setLook] = useState("Pastel & floral");
  const [budget, setBudget] = useState(budgets[1]);
  const [flavour, setFlavour] = useState("");
  const [idea, setIdea] = useState("");
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  const text = [
    "🎨 *Custom cake request* (from the CakeKavi website, demo)",
    "",
    `Occasion: ${occasion}`,
    `Serves: ${serves}`,
    `Look: ${look}`,
    `Budget: ${budget}`,
    flavour ? `Flavour: ${flavour}` : null,
    date ? `Date: ${date}` : null,
    idea ? `Idea: ${idea}` : null,
    name ? `Name: ${name}` : null,
    "",
    "I'll send reference photos here.",
  ]
    .filter((l) => l !== null)
    .join("\n");

  return (
    <section className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 md:px-[58px] md:py-24 lg:grid-cols-[1.4fr_1fr]">
      <form
        className="space-y-9"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(waLink(text), "_blank", "noopener");
        }}
      >
        <fieldset>
          <legend className="label text-base">What&apos;s the occasion?</legend>
          <div className="flex flex-wrap gap-2">
            {occasions.map((o) => (
              <button key={o} type="button" className="chip" aria-pressed={occasion === o} onClick={() => setOccasion(o)}>
                {o}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label text-base">How many people?</legend>
          <div className="flex flex-wrap gap-2">
            {servings.map((o) => (
              <button key={o} type="button" className="chip" aria-pressed={serves === o} onClick={() => setServes(o)}>
                {o}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="label text-base">Pick a look</legend>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {looks.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={look === l.id}
                onClick={() => setLook(l.id)}
                className={`flex h-24 items-end rounded-[20px] p-4 text-left font-bold transition ${look === l.id ? "ring-[3px] ring-ink ring-offset-2 ring-offset-cream" : "hover:-translate-y-0.5"}`}
                style={{ background: l.bg }}
              >
                {l.id}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="flav" className="label">Flavour</label>
            <input id="flav" className="field" placeholder="Chocolate, ribbon cake, red velvet…" value={flavour} onChange={(e) => setFlavour(e.target.value)} />
          </div>
          <div>
            <label htmlFor="cdate" className="label">Date</label>
            <input id="cdate" type="date" className="field" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>

        <div>
          <label htmlFor="idea" className="label">Describe your idea</label>
          <textarea
            id="idea"
            className="field"
            rows={4}
            placeholder="A two-tier Frozen cake with Elsa on top and snowflakes, name “Senuli” in silver."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />
          <p className="mt-1.5 text-sm text-muted">Have a photo? Attach it in WhatsApp after you press send.</p>
        </div>

        <fieldset>
          <legend className="label text-base">Budget</legend>
          <div className="flex flex-wrap gap-2">
            {budgets.map((o) => (
              <button key={o} type="button" className="chip" aria-pressed={budget === o} onClick={() => setBudget(o)}>
                {o}
              </button>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="cname" className="label">Your name</label>
          <input id="cname" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <button type="submit" className="btn btn-wa w-full text-base sm:w-auto">
          <WhatsAppIcon className="h-5 w-5" /> Send request on WhatsApp
        </button>
      </form>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="label">What we&apos;ll receive</p>
        <div className="rounded-[28px] bg-[#efe7dd] p-5">
          <div className="ml-auto max-w-[95%] whitespace-pre-line rounded-2xl rounded-tr-sm bg-[#d9fdd3] p-4 text-[14px] leading-relaxed shadow-sm">
            {text.replace(/\*/g, "")}
          </div>
        </div>
        <p className="mt-4 text-sm text-muted">Updates as you fill in the form. Nothing is sent until you press the button.</p>
      </aside>
    </section>
  );
}
