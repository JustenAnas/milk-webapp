import cowMilk from "@/assets/product-cow-milk.jpg";
import buffaloMilk from "@/assets/product-buffalo-milk.jpg";
import ghee from "@/assets/product-ghee.jpg";

export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: string;
  unit: string;
  image: string;
};

export const products: Product[] = [
  {
    id: "cow-milk",
    name: "Fresh Cow Milk",
    tagline: "Light, everyday nourishment",
    description:
      "Farm-fresh cow milk from our own indigenous herd. Grass-fed, no additives, delivered raw or lightly pasteurised.",
    price: "₹80",
    unit: "per litre",
    image: cowMilk,
  },
  {
    id: "buffalo-milk",
    name: "Rich Buffalo Milk",
    tagline: "Thick, creamy, protein-rich",
    description:
      "Full-fat buffalo milk perfect for curd, paneer and everyday cooking. Naturally rich, straight from the milking shed.",
    price: "₹95",
    unit: "per litre",
    image: buffaloMilk,
  },
  {
    id: "a2-ghee",
    name: "A2 Desi Ghee",
    tagline: "Bilona-churned, golden, aromatic",
    description:
      "Traditional bilona-method A2 ghee made from cultured curd of desi cow milk. Slow-cooked over wood fire for a nutty aroma.",
    price: "₹1,600",
    unit: "per 500 ml jar",
    image: ghee,
  },
];
