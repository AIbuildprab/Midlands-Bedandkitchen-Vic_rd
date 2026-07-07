import type { CSSProperties } from "react";

export type CatalogFilter = {
  value: string;
  label: string;
};

export type ProductItem = {
  category: string;
  name: string;
  tag: string;
  title: string;
  description: string;
  image: string;
  badge?: string;
};

export type SwatchItem = {
  category: string;
  name: string;
  title: string;
  subtitle: string;
  swatchStyle: CSSProperties;
};

export const wardrobeFilters: CatalogFilter[] = [
  { value: "all", label: "All styles" },
  { value: "sliding", label: "Sliding door" },
  { value: "shaker", label: "Shaker" },
  { value: "walkin", label: "Walk-in" },
  { value: "mirrored", label: "Mirrored" },
  { value: "alcove", label: "Alcove & loft" },
];

export const wardrobeProducts: ProductItem[] = [
  {
    category: "sliding",
    name: "Oak & mirror sliding",
    tag: "Sliding door",
    title: "Oak & mirror sliding",
    description:
      "Full-height oak-effect sliding panels with mirror inserts and soft-close track.",
    image: "/images/gmaps/wardrobes-oak-mirror-sliding.jpg",
    badge: "Popular",
  },
  {
    category: "mirrored",
    name: "Full mirror sliding",
    tag: "Mirrored",
    title: "Full mirror sliding",
    description: "Floor-to-ceiling mirror doors that visually double the room.",
    image: "/images/gmaps/wardrobes-mirror-sliding.jpg",
  },
  {
    category: "shaker",
    name: "Grey shaker suite",
    tag: "Shaker",
    title: "Grey shaker suite",
    description:
      "Full fitted bedroom — wardrobes, overbed storage and dressing table with lit mirror.",
    image: "/images/gmaps/bedroom-grey-shaker-fitted.jpg",
  },
  {
    category: "walkin",
    name: "Walk-in with glass display",
    tag: "Walk-in",
    title: "Walk-in with glass display",
    description:
      "Corner walk-in with LED shelving, hanging zones and glazed display unit.",
    image: "/images/gmaps/walk-in-wardrobe-led-glass.jpg",
    badge: "LED standard",
  },
  {
    category: "shaker",
    name: "Cream suite with desk nook",
    tag: "Shaker",
    title: "Cream suite with desk nook",
    description:
      "Cream fitted wardrobes with a built-in desk and top-box storage.",
    image: "/images/gmaps/wardrobes-cream-desk-nook.jpg",
  },
  {
    category: "alcove",
    name: "Navy loft fitted",
    tag: "Alcove & loft",
    title: "Navy loft fitted",
    description:
      "Angled navy cabinetry with brass handles, following the roof line.",
    image: "/images/gmaps/wardrobes-navy-loft.jpg",
  },
  {
    category: "walkin",
    name: "LED fitted interior",
    tag: "Walk-in",
    title: "LED fitted interior",
    description:
      "Open shelving, drawers and hanging space with LED strip lighting throughout.",
    image: "/images/gmaps/wardrobe-white-led-interior.jpg",
  },
  {
    category: "shaker",
    name: "Light oak dressing suite",
    tag: "Shaker",
    title: "Light oak dressing suite",
    description:
      "Light oak woodgrain fronts with a lit dressing nook and drawers.",
    image: "/images/gmaps/wardrobes-light-oak-dressing.jpg",
  },
  {
    category: "alcove",
    name: "Wall-to-wall interior",
    tag: "Alcove & loft",
    title: "Wall-to-wall interior",
    description:
      "Made-to-measure internal layout with shelving, hanging and drawer banks.",
    image: "/images/gmaps/wardrobe-white-interior-drawers.jpg",
  },
  {
    category: "alcove",
    name: "Navy eaves wardrobes",
    tag: "Alcove & loft",
    title: "Navy eaves wardrobes",
    description:
      "Navy doors with gold handles, shaped to the sloping ceiling.",
    image: "/images/gmaps/wardrobes-navy-eaves-gold.jpg",
    badge: "New",
  },
  {
    category: "walkin",
    name: "Corner dressing room",
    tag: "Walk-in",
    title: "Corner dressing room",
    description:
      "Wrap-around wardrobe doors forming a walk-in corner dressing area.",
    image: "/images/gmaps/walk-in-corner-wardrobes.jpg",
  },
  {
    category: "sliding",
    name: "Panelled mirror sliding",
    tag: "Sliding door",
    title: "Panelled mirror sliding",
    description:
      "Black-framed panelled sliders with central mirror doors.",
    image: "/images/gmaps/wardrobes-shoji-mirror-sliding.jpg",
  },
  {
    category: "walkin",
    name: "LED open wardrobe wall",
    tag: "Walk-in",
    title: "LED open wardrobe wall",
    description:
      "Open hanging, shelving and drawers with LED lighting on every bay.",
    image: "/images/gmaps/walk-in-led-shelving-drawers.jpg",
  },
];

export const kitchenFilters: CatalogFilter[] = [
  { value: "all", label: "All styles" },
  { value: "handleless", label: "Handleless" },
  { value: "shaker", label: "Shaker" },
  { value: "island", label: "Island" },
  { value: "splashback", label: "Glass splashback" },
];

export const kitchenProducts: ProductItem[] = [
  {
    category: "handleless",
    name: "Grey gloss handleless",
    tag: "Handleless",
    title: "Grey gloss handleless",
    description:
      "Grey gloss fronts with marble-effect worktops and full appliance bank.",
    image: "/images/gmaps/kitchen-grey-gloss-finished.jpg",
    badge: "Popular",
  },
  {
    category: "shaker",
    name: "Navy shaker",
    tag: "Shaker",
    title: "Navy shaker",
    description:
      "Navy shaker doors with brass hardware and herringbone flooring.",
    image: "/images/gmaps/kitchen-navy-shaker-herringbone.jpg",
  },
  {
    category: "shaker",
    name: "Navy & cream shaker",
    tag: "Shaker",
    title: "Navy & cream shaker",
    description:
      "Two-tone shaker with marble worktops and island seating.",
    image: "/images/gmaps/kitchen-navy-cream-shaker-island.jpg",
  },
  {
    category: "island",
    name: "Navy island, oak top",
    tag: "Island",
    title: "Navy island, oak top",
    description:
      "Handleless navy kitchen with a full-length oak-top island.",
    image: "/images/gmaps/kitchen-navy-handleless-island.jpg",
  },
  {
    category: "handleless",
    name: "White gloss line",
    tag: "Handleless",
    title: "White gloss line",
    description: "High-gloss white with integrated double ovens and skylight.",
    image: "/images/gmaps/kitchen-white-gloss-skylight.jpg",
  },
  {
    category: "handleless",
    name: "Cashmere gloss, LED",
    tag: "Handleless",
    title: "Cashmere gloss, LED",
    description:
      "Cashmere gloss fronts with LED worktop lighting and marble splashback.",
    image: "/images/gmaps/kitchen-cashmere-gloss-led.jpg",
  },
  {
    category: "island",
    name: "Grey gloss galley",
    tag: "Island",
    title: "Grey gloss galley",
    description: "Space-efficient grey gloss layout with quartz worktops.",
    image: "/images/gmaps/kitchen-grey-gloss-marble.jpg",
  },
  {
    category: "island",
    name: "Open-plan quartz island",
    tag: "Island",
    title: "Open-plan quartz island",
    description:
      "Large open-plan layout with gold-veined quartz island and seating for four.",
    image: "/images/gmaps/kitchen-openplan-island-quartz.jpg",
    badge: "New",
  },
  {
    category: "island",
    name: "Navy island, oak shelving",
    tag: "Island",
    title: "Navy island, oak shelving",
    description:
      "Navy island with solid oak worktop, brass tap and open oak shelf end.",
    image: "/images/gmaps/kitchen-navy-island-oak-shelves.jpg",
  },
];

export const finishFilters: CatalogFilter[] = [
  { value: "all", label: "All" },
  { value: "paint", label: "Painted" },
  { value: "wood", label: "Wood & grain" },
  { value: "glass", label: "Glass" },
  { value: "worktop", label: "Worktops" },
];

export const finishSwatches: SwatchItem[] = [
  {
    category: "paint",
    name: "Sage green",
    title: "Sage green",
    subtitle: "Painted shaker",
    swatchStyle: { background: "#9CAF88" },
  },
  {
    category: "paint",
    name: "Soft white",
    title: "Soft white",
    subtitle: "Painted matt",
    swatchStyle: {
      background: "#F4F1EA",
      border: "1px solid var(--line)",
    },
  },
  {
    category: "paint",
    name: "Charcoal",
    title: "Charcoal",
    subtitle: "Handleless gloss",
    swatchStyle: { background: "#3D3D3D" },
  },
  {
    category: "wood",
    name: "Natural oak",
    title: "Natural oak",
    subtitle: "Woodgrain veneer",
    swatchStyle: {
      background: "linear-gradient(135deg,#C4A574,#8B6914)",
    },
  },
  {
    category: "wood",
    name: "Grey oak",
    title: "Grey oak",
    subtitle: "Woodgrain veneer",
    swatchStyle: {
      background: "linear-gradient(135deg,#A89F91,#6B6560)",
    },
  },
  {
    category: "wood",
    name: "Walnut",
    title: "Walnut",
    subtitle: "Interior shelving",
    swatchStyle: {
      background: "linear-gradient(135deg,#5C4033,#3E2723)",
    },
  },
  {
    category: "glass",
    name: "Azure glass",
    title: "Azure glass",
    subtitle: "Splashback colour",
    swatchStyle: {
      background: "linear-gradient(135deg,#4A90D9,#2E5A8B)",
    },
  },
  {
    category: "glass",
    name: "Violet glass",
    title: "Violet glass",
    subtitle: "Splashback colour",
    swatchStyle: {
      background: "linear-gradient(135deg,#7B5BA8,#4A3566)",
    },
  },
  {
    category: "glass",
    name: "Bronze mirror",
    title: "Bronze mirror",
    subtitle: "Wardrobe doors",
    swatchStyle: {
      background: "linear-gradient(135deg,#8B7355,#5C4A3A)",
    },
  },
  {
    category: "worktop",
    name: "Quartz white",
    title: "Quartz white",
    subtitle: "Kitchen worktop",
    swatchStyle: {
      background: "linear-gradient(135deg,#E8E8E8,#D0D0D0)",
    },
  },
  {
    category: "worktop",
    name: "Concrete grey",
    title: "Concrete grey",
    subtitle: "Kitchen worktop",
    swatchStyle: {
      background: "linear-gradient(135deg,#9E9E9E,#616161)",
    },
  },
  {
    category: "worktop",
    name: "Butcher block",
    title: "Butcher block",
    subtitle: "Oak island top",
    swatchStyle: {
      background: "linear-gradient(135deg,#DEB887,#8B6914)",
    },
  },
];

export const storageFilters: CatalogFilter[] = [
  { value: "all", label: "All" },
  { value: "living", label: "Living" },
  { value: "hall", label: "Hall & stairs" },
  { value: "office", label: "Home office" },
];

export const storageProducts: ProductItem[] = [
  {
    category: "living",
    name: "Media wall",
    tag: "Living",
    title: "Media wall",
    description:
      "TV wall with integrated fireplace, concealed cabling and LED lighting.",
    image: "/images/gmaps/media-wall-fireplace.jpg",
  },
  {
    category: "hall",
    name: "Under-stairs",
    tag: "Hall & stairs",
    title: "Under-stairs",
    description:
      "Made-to-measure cupboards following the stair line — coats, shoes and utilities.",
    image: "/images/gmaps/under-stairs-storage.jpg",
  },
  {
    category: "hall",
    name: "Under-stairs cupboards",
    tag: "Hall & stairs",
    title: "Under-stairs cupboards",
    description:
      "Full bank of hallway cupboards fitted under the staircase, cut to the string line.",
    image: "/images/gmaps/under-stairs-cupboards-hallway.jpg",
    badge: "New",
  },
  {
    category: "hall",
    name: "Angled stair doors",
    tag: "Hall & stairs",
    title: "Angled stair doors",
    description:
      "Push-open angled doors that track the staircase exactly — no wasted space.",
    image: "/images/gmaps/under-stairs-angled-doors.jpg",
  },
  {
    category: "hall",
    name: "Loft eaves storage",
    tag: "Hall & stairs",
    title: "Loft eaves storage",
    description:
      "Shelving, hanging and drawers built into sloping loft eaves.",
    image: "/images/gmaps/loft-eaves-storage-dark-trim.jpg",
  },
  {
    category: "office",
    name: "Home office",
    tag: "Home office",
    title: "Built-in desk",
    description:
      "Corner desk with drawer banks and wardrobe storage for work-from-home.",
    image: "/images/gmaps/home-office-fitted.jpg",
  },
  {
    category: "living",
    name: "Oak media nook",
    tag: "Living",
    title: "Oak media nook",
    description: "Oak-lined display nook framed with shaker cabinets.",
    image: "/images/gmaps/media-nook-oak-shaker.jpg",
  },
  {
    category: "living",
    name: "Commercial joinery",
    tag: "Living",
    title: "Commercial joinery",
    description:
      "Bars, counters and front-of-house joinery for commercial spaces.",
    image: "/images/gmaps/joinery-commercial-bar.jpg",
  },
  {
    category: "living",
    name: "Retail shelving",
    tag: "Living",
    title: "Retail LED shelving",
    description:
      "LED-lit display shelving with lockable drawers for retail units.",
    image: "/images/gmaps/joinery-retail-shelving.jpg",
  },
];
