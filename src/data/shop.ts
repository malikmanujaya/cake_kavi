/** Shop details for the demo. CakeKavi is fictional; WhatsApp orders reach CodeMithuru. */
export const shop = {
  name: "CakeKavi",
  tagline: "Every Cake Tells a Sweet Story",
  /** Sinhala: "Your joy, from our cake." */
  taglineSi: "ඔබේ සතුට, අපේ කේක් එකෙන්",
  address: "41 High Level Road, Nugegoda",
  hours: "Every day, 9am – 8pm",
  phoneDisplay: "076 902 8006",
  whatsapp: "94769028006",
  email: "hello@cakekavi.lk",
};

export const waLink = (text: string) => `https://wa.me/${shop.whatsapp}?text=${encodeURIComponent(text)}`;

export const builder = {
  name: "CodeMithuru",
  link: waLink("Hi CodeMithuru, I'd like an online shop like CakeKavi."),
};
