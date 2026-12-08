export type MenuCategory = "cookies" | "pastries" | "cakes";
export type Accent = "sage" | "blue" | "rose" | "teal";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  priceLabel: string;
  category: MenuCategory;
  shipsWell: boolean;
  allergens: string[];
  active: boolean;
  featured: boolean;
  accent: Accent;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "chocolate-chunk-cookie",
    name: "Chocolate Chunk Cookie",
    description:
      "Crisp edges, a soft gooey center, and pools of melted chocolate in every bite.",
    price: 4,
    priceLabel: "$4",
    category: "cookies",
    shipsWell: true,
    allergens: ["gluten", "dairy", "eggs"],
    active: true,
    featured: true,
    accent: "sage",
  },
  {
    id: "pistachio-baklava",
    name: "Pistachio Baklava",
    description:
      "Layers of golden phyllo, pistachio, and rosewater syrup — my grandmother's recipe, kept exactly as she made it.",
    price: 32,
    priceLabel: "$32 / box of 12",
    category: "pastries",
    shipsWell: true,
    allergens: ["gluten", "nuts", "dairy"],
    active: true,
    featured: true,
    accent: "blue",
  },
  {
    id: "rose-cardamom-cupcake",
    name: "Rose Cardamom Cupcake",
    description:
      "Cardamom-spiced cake, rosewater buttercream, and a few dried petals on top.",
    price: 5,
    priceLabel: "$5",
    category: "cakes",
    shipsWell: false,
    allergens: ["gluten", "dairy", "eggs"],
    active: true,
    featured: true,
    accent: "rose",
  },
  {
    id: "persian-love-cake",
    name: "Persian Love Cake",
    description:
      "A dense almond-rosewater cake with a cracked sugar top — made for someone you love.",
    price: 42,
    priceLabel: "$42 / whole cake",
    category: "cakes",
    shipsWell: true,
    allergens: ["nuts", "dairy", "eggs"],
    active: true,
    featured: true,
    accent: "teal",
  },
];

export const CATEGORIES: { id: "all" | MenuCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "cookies", label: "Cookies" },
  { id: "pastries", label: "Pastries" },
  { id: "cakes", label: "Cakes" },
];
