// app/data/products.ts

// The shape of one product. Everything in the app is typed against this.
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
    image: "/shipyard/products/wave-runner.svg",
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
    image: "/shipyard/products/pulse-buds.svg",
  },
  {
    id: "cloud-watch",
    name: "Cloud Watch",
    tagline: "Smart tracking for everyday life.",
    price: 159,
    category: "Wearables",
    emoji: "⌚",
    accent: "#54b9a8",
    description:
      "A modern smartwatch with health tracking and a beautiful display.",
    specs: ["AMOLED display", "Heart rate tracking", "Water resistant", "Long battery life"],
    image: "/shipyard/products/cloud-watch.svg",
  },
  {
    id: "nova-speaker",
    name: "Nova Speaker",
    tagline: "Big sound in a compact design.",
    price: 79,
    category: "Audio",
    emoji: "🔊",
    accent: "#f39b62",
    description:
      "A portable Bluetooth speaker with rich sound and deep bass.",
    specs: ["Bluetooth 5.3", "12-hour battery", "USB-C charging", "Portable design"],
    image: "/shipyard/products/nova-speaker.svg",
  },
  {
    id: "pixel-camera",
    name: "Pixel Camera",
    tagline: "Capture every little detail.",
    price: 249,
    category: "Gadgets",
    emoji: "📷",
    accent: "#db79a8",
    description:
      "A compact digital camera for capturing everyday memories.",
    specs: ["High-resolution sensor", "HD video", "Compact design", "Rechargeable battery"],
    image: "/shipyard/products/pixel-camera.svg",
  },
  {
    id: "street-flex",
    name: "Street Flex",
    tagline: "Comfort meets everyday street style.",
    price: 119,
    category: "Sneakers",
    emoji: "👟",
    accent: "#8b9aaf",
    description:
      "Comfortable everyday sneakers with a flexible sole.",
    specs: ["Breathable upper", "Flexible sole", "Lightweight design", "Unisex sizing"],
    image: "/shipyard/products/street-flex.svg",
  },
];

// Helper: look up one product by its id. Returns undefined if not found.
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}