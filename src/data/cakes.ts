/**
 * Sample catalogue for the CakeKavi demo. The shop, cakes, prices and
 * reviews are fictional. Photos are free Unsplash images stored in
 * /public/cakes (4:5 product shots) and /public/hero (round cut-outs).
 */

export type Category = "birthday" | "wedding" | "anniversary" | "kids" | "chocolate" | "cupcakes";

export const categories: { id: Category; label: string; si: string }[] = [
  { id: "birthday", label: "Birthday", si: "උපන්දින" },
  { id: "wedding", label: "Wedding & Engagement", si: "මංගල" },
  { id: "anniversary", label: "Anniversary", si: "සංවත්සර" },
  { id: "kids", label: "Kids' party", si: "ළමා සාද" },
  { id: "chocolate", label: "Chocolate", si: "චොකලට්" },
  { id: "cupcakes", label: "Cupcakes", si: "කප් කේක්" },
];

/** A size the customer can pick. `price` is the full price in rupees. */
export type Size = { label: string; serves: string; price: number };

export type Cake = {
  slug: string;
  name: string;
  /** One-line story, shown on cards and the hero. */
  tagline: string;
  description: string;
  flavour: string;
  categories: Category[];
  sizes: Size[];
  /** Flavours the sponge can be swapped to. The first is the default. */
  flavours: string[];
  tags: string[];
  /** Days of notice needed before delivery. */
  noticeDays: number;
  soldOut?: boolean;
  bestseller?: boolean;
  /** Can carry a short written message on top. */
  message?: boolean;
};

/** Standard sizes for round cakes, scaled from a price per kilo. */
const perKg = (kg1: number): Size[] => [
  { label: "1 kg", serves: "8–10", price: kg1 },
  { label: "1.5 kg", serves: "12–15", price: Math.round((kg1 * 1.45) / 50) * 50 },
  { label: "2 kg", serves: "18–20", price: Math.round((kg1 * 1.9) / 50) * 50 },
];

const sponges = ["Vanilla butter", "Chocolate", "Red velvet", "Coffee"];

export const cakes: Cake[] = [
  {
    slug: "cranberry-wreath",
    name: "Cranberry Chocolate Wreath",
    tagline: "A crown of sugared cranberries and rosemary on dark chocolate.",
    description:
      "Dark chocolate ring cake, glazed and finished with whipped ganache, sugared cranberries and sprigs of rosemary. Made for the table at Christmas, but nobody's stopping you in July.",
    flavour: "Dark chocolate · Cranberry · Rosemary",
    categories: ["chocolate", "anniversary"],
    sizes: perKg(6900),
    flavours: ["Dark chocolate"],
    tags: ["Seasonal", "Egg-free option"],
    noticeDays: 2,
    bestseller: true,
  },
  {
    slug: "rainbow-slice",
    name: "Rainbow Slice Party",
    tagline: "Eight pastel slices, one for every friend at the table.",
    description:
      "A vanilla sponge cut into eight, each slice topped in its own pastel fondant, ringed with buttercream rosettes and sprinkles. Pre-cut, so the party never waits for a knife.",
    flavour: "Vanilla · Buttercream · Sprinkles",
    categories: ["kids", "birthday"],
    sizes: perKg(6200),
    flavours: sponges,
    tags: ["Pre-sliced", "Kids' favourite"],
    noticeDays: 2,
    message: true,
  },
  {
    slug: "chocolate-crown",
    name: "Chocolate Strawberry Crown",
    tagline: "Glossy chocolate petals and fresh Nuwara Eliya strawberries.",
    description:
      "Chocolate fudge sponge under a crown of piped ganache petals, chocolate crunch and fresh hill-country strawberries.",
    flavour: "Chocolate fudge · Ganache · Strawberry",
    categories: ["chocolate", "birthday"],
    sizes: perKg(6500),
    flavours: ["Chocolate fudge", "Chocolate & coffee"],
    tags: ["Fresh fruit"],
    noticeDays: 1,
    bestseller: true,
    message: true,
  },
  {
    slug: "birthday-swirl",
    name: "Happy Birthday Swirl",
    tagline: "The classic: butter cake, pastel letters, a ring of rosettes.",
    description:
      "Soft butter cake covered in mint buttercream, hand-piped pastel lettering and a border of vanilla rosettes. The name on top is free.",
    flavour: "Butter cake · Vanilla buttercream",
    categories: ["birthday", "kids"],
    sizes: perKg(4200),
    flavours: sponges,
    tags: ["Name included", "Same-day"],
    noticeDays: 0,
    message: true,
  },
  {
    slug: "cherry-blossom",
    name: "Cherry Blossom Pink",
    tagline: "Tall, pink and covered in glazed cherries.",
    description:
      "Four layers of strawberry sponge in pink buttercream, finished with glazed cherries and a buttercream crown.",
    flavour: "Strawberry sponge · Cherry",
    categories: ["birthday", "anniversary"],
    sizes: perKg(5800),
    flavours: ["Strawberry", ...sponges],
    tags: ["Tall cake"],
    noticeDays: 1,
    message: true,
  },
  {
    slug: "strawberry-drip",
    name: "Strawberry Sprinkle Drip",
    tagline: "Pink drip, confetti sides and cherries on top.",
    description:
      "Vanilla sponge with strawberry jam, a pink chocolate drip and a band of rainbow sprinkles.",
    flavour: "Vanilla · Strawberry jam",
    categories: ["birthday", "kids"],
    sizes: perKg(6200),
    flavours: sponges,
    tags: ["Drip cake"],
    noticeDays: 1,
    message: true,
  },
  {
    slug: "midnight-drip",
    name: "Midnight Chocolate Drip",
    tagline: "White buttercream, dark ganache, chocolate shavings.",
    description:
      "Chocolate sponge in smooth vanilla buttercream with a thick dark chocolate drip and shaved chocolate on top.",
    flavour: "Chocolate · Vanilla buttercream",
    categories: ["chocolate", "birthday"],
    sizes: perKg(5900),
    flavours: ["Chocolate", "Red velvet", "Vanilla butter"],
    tags: ["Drip cake"],
    noticeDays: 1,
    message: true,
  },
  {
    slug: "mint-confetti",
    name: "Mint Confetti Party",
    tagline: "Mint frosting, pink rosettes and a confetti base.",
    description:
      "Vanilla funfetti sponge in mint buttercream, with pink rosettes on top and a sprinkle border around the base.",
    flavour: "Funfetti vanilla",
    categories: ["kids", "birthday"],
    sizes: perKg(5500),
    flavours: ["Funfetti vanilla", ...sponges],
    tags: ["Kids' favourite"],
    noticeDays: 1,
    message: true,
  },
  {
    slug: "black-forest",
    name: "Black Forest Cherry",
    tagline: "Three chocolate layers, cream and dark cherries.",
    description:
      "Naked chocolate sponge layered with whipped cream, cherry compote and finished with cherries and ganache.",
    flavour: "Chocolate · Cream · Cherry",
    categories: ["chocolate", "anniversary"],
    sizes: perKg(6400),
    flavours: ["Chocolate"],
    tags: ["Bestseller"],
    noticeDays: 1,
    bestseller: true,
  },
  {
    slug: "chocolate-rose",
    name: "Chocolate Rose Birthday",
    tagline: "Buttercream roses in three shades of chocolate.",
    description:
      "Chocolate cake under a garden of piped chocolate roses, with a ganache drip and your message in script.",
    flavour: "Chocolate · Mocha buttercream",
    categories: ["birthday", "chocolate"],
    sizes: perKg(6800),
    flavours: ["Chocolate", "Chocolate & coffee"],
    tags: ["Hand-piped"],
    noticeDays: 2,
    message: true,
  },
  {
    slug: "blush-three-tier",
    name: "Blush Rose Three-Tier",
    tagline: "Three tiers of blush buttercream and fresh roses.",
    description:
      "A three-tier wedding cake in blush buttercream, dressed with fresh garden roses on the day. Includes a tasting box and delivery set-up at the venue.",
    flavour: "Vanilla · Ribbon cake layers",
    categories: ["wedding"],
    sizes: [
      { label: "3 tiers · 4.5 kg", serves: "60–70", price: 38500 },
      { label: "3 tiers · 6 kg", serves: "90–100", price: 49500 },
    ],
    flavours: ["Vanilla", "Chocolate", "Red velvet", "Love cake (tier 1)"],
    tags: ["Venue set-up", "Tasting box"],
    noticeDays: 14,
  },
  {
    slug: "berry-cascade",
    name: "Berry Cascade Two-Tier",
    tagline: "Two tiers with fresh strawberries spilling down.",
    description:
      "Two tiers of vanilla sponge in whipped cream, with fresh strawberries and blueberries cascading from the top.",
    flavour: "Vanilla · Whipped cream · Berries",
    categories: ["wedding", "anniversary"],
    sizes: [
      { label: "2 tiers · 3 kg", serves: "35–40", price: 21500 },
      { label: "2 tiers · 4 kg", serves: "50–55", price: 27500 },
    ],
    flavours: ["Vanilla", "Chocolate"],
    tags: ["Fresh fruit"],
    noticeDays: 7,
  },
  {
    slug: "strawberry-naked",
    name: "Strawberry Daisy Naked Cake",
    tagline: "Lightly frosted layers, strawberries and daisies.",
    description:
      "A semi-naked vanilla cake with cream cheese frosting, fresh strawberries and edible daisies. Lovely for engagements.",
    flavour: "Vanilla · Cream cheese · Strawberry",
    categories: ["wedding", "anniversary"],
    sizes: perKg(7200),
    flavours: ["Vanilla", "Lemon"],
    tags: ["Fresh fruit", "Engagement"],
    noticeDays: 2,
  },
  {
    slug: "macaron-dream",
    name: "Macaron Dream",
    tagline: "Pink stripes, a white drip and a pile of macarons.",
    description:
      "Striped strawberry buttercream, a white chocolate drip and a crown of French macarons.",
    flavour: "Strawberry · White chocolate",
    categories: ["anniversary", "birthday"],
    sizes: perKg(7800),
    flavours: ["Strawberry", "Vanilla butter"],
    tags: ["Macarons"],
    noticeDays: 2,
    message: true,
  },
  {
    slug: "mocha-mousse",
    name: "Mocha Mousse Drip",
    tagline: "Coffee mousse on chocolate sponge, under a pearl drip.",
    description:
      "A layer of light coffee mousse on chocolate sponge, glazed and topped with chocolate pearls.",
    flavour: "Coffee mousse · Chocolate",
    categories: ["chocolate"],
    sizes: perKg(6600),
    flavours: ["Coffee & chocolate"],
    tags: ["Mousse"],
    noticeDays: 1,
  },
  {
    slug: "blackberry-lavender",
    name: "Blackberry Lavender",
    tagline: "Vanilla cream, blackberries and lilac rosettes.",
    description:
      "Vanilla sponge with blackberry jam, frosted in vanilla cream and topped with blackberries and lilac buttercream flowers.",
    flavour: "Vanilla · Blackberry",
    categories: ["anniversary"],
    sizes: perKg(7400),
    flavours: ["Vanilla", "Lemon"],
    tags: ["Fresh fruit"],
    noticeDays: 2,
  },
  {
    slug: "meringue-crown",
    name: "Meringue Crown Chocolate",
    tagline: "Toasted meringue kisses on a chocolate drip cake.",
    description:
      "Chocolate cake in caramel buttercream with a ganache drip and a crown of toasted meringue kisses.",
    flavour: "Chocolate · Caramel",
    categories: ["chocolate", "birthday"],
    sizes: perKg(7900),
    flavours: ["Chocolate"],
    tags: ["Showstopper"],
    noticeDays: 2,
    soldOut: true,
  },
  {
    slug: "blueberry-cloud",
    name: "Blueberry Vanilla Cloud",
    tagline: "Soft cream frosting and fresh blueberries.",
    description:
      "A light vanilla chiffon in whipped cream, finished with a little heap of blueberries.",
    flavour: "Vanilla chiffon · Cream",
    categories: ["anniversary", "birthday"],
    sizes: perKg(5600),
    flavours: ["Vanilla chiffon"],
    tags: ["Light"],
    noticeDays: 1,
    message: true,
  },
  {
    slug: "ice-cream-cone",
    name: "Ice Cream Cone Party",
    tagline: "A melting cone on a funfetti cake.",
    description:
      "Funfetti vanilla cake with a pink drip and an upside-down ice cream cone melting on top.",
    flavour: "Funfetti vanilla",
    categories: ["kids", "birthday"],
    sizes: perKg(6900),
    flavours: ["Funfetti vanilla", "Chocolate"],
    tags: ["Kids' favourite"],
    noticeDays: 2,
    message: true,
  },
  {
    slug: "cherry-cupcakes",
    name: "Cherry Top Cupcakes",
    tagline: "Pink swirls and a cherry on every one.",
    description: "Vanilla cupcakes with pink buttercream swirls, sprinkles and a glazed cherry.",
    flavour: "Vanilla",
    categories: ["cupcakes", "kids"],
    sizes: [
      { label: "Box of 6", serves: "6", price: 2400 },
      { label: "Box of 12", serves: "12", price: 4500 },
    ],
    flavours: ["Vanilla", "Chocolate"],
    tags: ["Party box"],
    noticeDays: 0,
  },
  {
    slug: "mint-cupcakes",
    name: "Mint Swirl Cupcakes",
    tagline: "Mint buttercream and rainbow sprinkles.",
    description: "Vanilla cupcakes with tall mint buttercream swirls rolled in rainbow sprinkles.",
    flavour: "Vanilla · Mint buttercream",
    categories: ["cupcakes", "kids"],
    sizes: [
      { label: "Box of 6", serves: "6", price: 2200 },
      { label: "Box of 12", serves: "12", price: 4200 },
    ],
    flavours: ["Vanilla", "Chocolate"],
    tags: ["Party box"],
    noticeDays: 0,
  },
  {
    slug: "rose-cupcake-platter",
    name: "Rose Cupcake Platter",
    tagline: "Twelve piped roses, mixed flavours.",
    description:
      "A platter of twelve cupcakes, half vanilla rose and half chocolate with strawberry, ready to put on the table.",
    flavour: "Vanilla · Chocolate",
    categories: ["cupcakes", "wedding"],
    sizes: [
      { label: "Platter of 12", serves: "12", price: 4800 },
      { label: "Platter of 24", serves: "24", price: 9200 },
    ],
    flavours: ["Mixed"],
    tags: ["Platter"],
    noticeDays: 1,
  },
];

export const cakeBySlug = (slug: string) => cakes.find((c) => c.slug === slug);

/** The four round cut-outs used by the home page slider, with their colours. */
export const heroSlides = [
  { slug: "cranberry-wreath", img: "wreath", word: "Wreath", color: "#C65A6E", accent: "#FFE1E7" },
  { slug: "rainbow-slice", img: "rainbow", word: "Rainbow", color: "#4FAEA6", accent: "#E3FFFB" },
  { slug: "chocolate-crown", img: "crown", word: "Crown", color: "#A3633F", accent: "#FFE9D9" },
  { slug: "birthday-swirl", img: "birthday", word: "Swirl", color: "#9580C4", accent: "#F1EAFF" },
] as const;

/** Delivery charges by district, in rupees. */
export const deliveryZones = [
  { district: "Colombo", fee: 450, note: "Same day if ordered by 11am" },
  { district: "Gampaha", fee: 750, note: "Next day" },
  { district: "Kalutara", fee: 850, note: "Next day" },
  { district: "Kandy", fee: 1500, note: "Two days, chilled van" },
  { district: "Galle", fee: 1500, note: "Two days, chilled van" },
  { district: "Kurunegala", fee: 1400, note: "Two days, chilled van" },
  { district: "Pick up from the bakery", fee: 0, note: "Nugegoda, 9am–8pm" },
];

export const extras = [
  { id: "candles", label: "Candles & topper", price: 350 },
  { id: "card", label: "Greeting card", price: 250 },
  { id: "eggless", label: "Make it egg-free", price: 600 },
];

export const reviews = [
  {
    name: "Dilini R.",
    place: "Nugegoda",
    text: "Ordered at 9 in the morning, the cake was at my daughter's school by 1. The rainbow one disappeared in four minutes.",
  },
  {
    name: "Ashan P.",
    place: "Kandy",
    text: "They sent a sketch on WhatsApp before baking our engagement cake. It looked exactly like the drawing, and it tasted better than it looked.",
  },
  {
    name: "Fathima N.",
    place: "Dehiwala",
    text: "Egg-free chocolate that actually tastes like chocolate. My mother-in-law asked for the number.",
  },
];

export const rupees = (n: number) => "Rs. " + n.toLocaleString("en-LK");
