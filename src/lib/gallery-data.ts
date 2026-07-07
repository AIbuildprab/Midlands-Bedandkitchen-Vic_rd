import type { CSSProperties } from "react";

export type GalleryCategory = "wardrobes" | "kitchens" | "storage";

export type GalleryItem = {
  category: GalleryCategory;
  name: string;
  image: string;
  imageStyle?: CSSProperties;
  caption: string;
  tag: string;
  whatsappText: string;
};

export const galleryItems: GalleryItem[] = [
  {
    category: "kitchens",
    name: "Navy shaker kitchen, herringbone floor",
    image: "/images/gmaps/kitchen-navy-shaker-herringbone.jpg",
    caption: "Navy shaker kitchen with brass hardware",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the navy shaker kitchen shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "Navy handleless kitchen with island",
    image: "/images/gmaps/kitchen-navy-handleless-island.jpg",
    caption: "Handleless navy kitchen with oak-top island",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the navy handleless kitchen with island shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "Navy & cream shaker kitchen",
    image: "/images/gmaps/kitchen-navy-cream-shaker-island.jpg",
    caption: "Navy & cream shaker kitchen with marble worktops",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the navy and cream shaker kitchen shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "Grey gloss handleless kitchen",
    image: "/images/gmaps/kitchen-grey-gloss-finished.jpg",
    caption: "Grey gloss handleless kitchen, marble-effect worktops",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the grey gloss kitchen shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "White gloss kitchen with skylight",
    image: "/images/gmaps/kitchen-white-gloss-skylight.jpg",
    caption: "White gloss kitchen with integrated appliances",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the white gloss kitchen shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "Cashmere gloss kitchen, LED worktop lighting",
    image: "/images/gmaps/kitchen-cashmere-gloss-led.jpg",
    caption: "Cashmere gloss kitchen with LED worktop lighting",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the cashmere gloss kitchen with LED lighting shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "Open-plan kitchen with quartz island",
    image: "/images/gmaps/kitchen-openplan-island-quartz.jpg",
    caption: "Open-plan kitchen with gold-veined quartz island & seating",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the open-plan quartz island kitchen shown on your site. Could you tell me more?",
  },
  {
    category: "kitchens",
    name: "Navy island with oak top & shelves",
    image: "/images/gmaps/kitchen-navy-island-oak-shelves.jpg",
    caption: "Navy island with solid oak worktop & open oak shelving",
    tag: "Kitchens",
    whatsappText:
      "Hi, I'm interested in the navy island with oak worktop shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Navy fitted wardrobes, loft room",
    image: "/images/gmaps/wardrobes-navy-loft.jpg",
    caption: "Navy fitted wardrobes with brass handles, built into the eaves",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the navy fitted wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Grey shaker fitted bedroom",
    image: "/images/gmaps/bedroom-grey-shaker-fitted.jpg",
    caption: "Full fitted bedroom — wardrobes, overbed storage & dresser",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the grey shaker fitted bedroom shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Oak & mirror sliding wardrobes",
    image: "/images/gmaps/wardrobes-oak-mirror-sliding.jpg",
    caption: "Oak-effect sliding wardrobes with mirror panels",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the oak and mirror sliding wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Walk-in wardrobe, LED & glass",
    image: "/images/gmaps/walk-in-wardrobe-led-glass.jpg",
    caption: "Walk-in wardrobe with LED lighting & glass display unit",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the walk-in wardrobe with LED lighting shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "White fitted wardrobe interior",
    image: "/images/gmaps/wardrobe-white-led-interior.jpg",
    caption: "Fitted wardrobe interior with LED strip lighting",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the LED fitted wardrobe interior shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Light oak wardrobes with dressing nook",
    image: "/images/gmaps/wardrobes-light-oak-dressing.jpg",
    caption: "Light oak wardrobes with lit dressing nook",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the light oak fitted wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Mirror sliding door wardrobes",
    image: "/images/gmaps/wardrobes-mirror-sliding.jpg",
    caption: "Full-height mirror sliding door wardrobes",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the mirror sliding wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Cream wardrobes with desk nook",
    image: "/images/gmaps/wardrobes-cream-desk-nook.jpg",
    caption: "Cream fitted wardrobes with built-in desk nook",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the fitted wardrobes with desk nook shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Navy eaves wardrobes, gold handles",
    image: "/images/gmaps/wardrobes-navy-eaves-gold.jpg",
    caption: "Navy fitted wardrobes shaped to the eaves, gold handles",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the navy eaves wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Walk-in corner wardrobes",
    image: "/images/gmaps/walk-in-corner-wardrobes.jpg",
    caption: "Walk-in corner dressing room with spotlighting",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the walk-in corner wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Shoji-style mirror sliding doors",
    image: "/images/gmaps/wardrobes-shoji-mirror-sliding.jpg",
    caption: "Panelled sliding wardrobes with central mirror doors",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the panelled sliding wardrobes shown on your site. Could you tell me more?",
  },
  {
    category: "wardrobes",
    name: "Walk-in LED shelving & drawers",
    image: "/images/gmaps/walk-in-led-shelving-drawers.jpg",
    caption: "Open wardrobe wall with LED-lit shelving & drawers",
    tag: "Wardrobes",
    whatsappText:
      "Hi, I'm interested in the LED open wardrobe wall shown on your site. Could you tell me more?",
  },
  {
    category: "storage",
    name: "Under-stairs storage",
    image: "/images/gmaps/under-stairs-storage.jpg",
    caption: "Made-to-measure under-stairs storage",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in under-stairs storage like shown on your site.",
  },
  {
    category: "storage",
    name: "Under-stairs cupboards, hallway",
    image: "/images/gmaps/under-stairs-cupboards-hallway.jpg",
    caption: "White under-stairs cupboards following the stair line",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in the under-stairs cupboards shown on your site. Could you tell me more?",
  },
  {
    category: "storage",
    name: "Angled under-stairs doors",
    image: "/images/gmaps/under-stairs-angled-doors.jpg",
    caption: "Angled under-stairs doors, cut to the staircase",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in the angled under-stairs storage shown on your site. Could you tell me more?",
  },
  {
    category: "storage",
    name: "Loft eaves storage, dark trim",
    image: "/images/gmaps/loft-eaves-storage-dark-trim.jpg",
    caption: "Loft eaves storage with shelving, drawers & dark trim",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in the loft eaves storage shown on your site. Could you tell me more?",
  },
  {
    category: "storage",
    name: "Loft eaves LED shelving",
    image: "/images/gmaps/loft-eaves-led-shelving.jpg",
    caption: "Under-eaves wardrobe & LED shelving in a loft room",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in the loft eaves shelving shown on your site. Could you tell me more?",
  },
  {
    category: "storage",
    name: "Media wall with fireplace",
    image: "/images/gmaps/media-wall-fireplace.jpg",
    caption: "Media wall with integrated fireplace & LED lighting",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in the media wall project shown on your site.",
  },
  {
    category: "storage",
    name: "Oak media nook, shaker cabinets",
    image: "/images/gmaps/media-nook-oak-shaker.jpg",
    caption: "Oak-lined media nook with shaker cabinets",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in the oak media nook shown on your site.",
  },
  {
    category: "storage",
    name: "Fitted home office",
    image: "/images/gmaps/home-office-fitted.jpg",
    caption: "Fitted home office — desk, drawers & cupboards",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in a fitted home office like shown on your site.",
  },
  {
    category: "storage",
    name: "Commercial bar joinery",
    image: "/images/gmaps/joinery-commercial-bar.jpg",
    caption: "Commercial joinery — marble-effect bar installation",
    tag: "Storage",
    whatsappText:
      "Hi, I'm interested in your commercial joinery work shown on your site.",
  },
];

import { WHATSAPP_PHONE } from "./site-contact";

export { WHATSAPP_PHONE };

export function whatsappUrl(text: string) {
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(text)}`;
}
