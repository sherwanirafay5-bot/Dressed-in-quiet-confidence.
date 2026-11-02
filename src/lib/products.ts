import s1 from "@/assets/s1.jpg";
import s2 from "@/assets/s2.jpg";
import s3 from "@/assets/s3.jpg";
import s4 from "@/assets/s4.jpg";
import w1 from "@/assets/w1.jpg";
import w2 from "@/assets/w2.jpg";
import w3 from "@/assets/w3.jpg";
import w4 from "@/assets/w4.jpg";

export type Product = {
  id: string;
  name: string;
  type: "Shirt" | "T-Shirt";
  fabric: string;
  price: number;
  image: string;
  season: "summer" | "winter";
};

export const products: Product[] = [
  { id: "s1", name: "Ivory Linen Signature Shirt", type: "Shirt", fabric: "100% European Linen", price: 6500, image: s1, season: "summer" },
  { id: "s2", name: "Sage Oversized Tee", type: "T-Shirt", fabric: "240 GSM Supima Cotton", price: 2800, image: s2, season: "summer" },
  { id: "s3", name: "Azure Cuban Resort Shirt", type: "Shirt", fabric: "Linen-Cotton Blend", price: 5200, image: s3, season: "summer" },
  { id: "s4", name: "Onyx Piqué Polo", type: "T-Shirt", fabric: "Mercerised Piqué Cotton", price: 3900, image: s4, season: "summer" },
  { id: "w1", name: "Charcoal Wool Overshirt", type: "Shirt", fabric: "Brushed Wool Blend", price: 8000, image: w1, season: "winter" },
  { id: "w2", name: "Camel Heavyweight Henley", type: "T-Shirt", fabric: "Waffle-Knit Cotton", price: 4200, image: w2, season: "winter" },
  { id: "w3", name: "Burgundy Corduroy Shirt", type: "Shirt", fabric: "Fine-Wale Corduroy", price: 7200, image: w3, season: "winter" },
  { id: "w4", name: "Midnight Merino Knit Polo", type: "T-Shirt", fabric: "Extra-Fine Merino", price: 5800, image: w4, season: "winter" },
];

export const formatPKR = (n: number) => `PKR ${n.toLocaleString("en-PK")}`;
