import type { Metadata } from "next";
import MenuClient from "./MenuClient";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore Taste of India Bhopal menu — pure vegetarian South Indian, North Indian, Thali, Chinese, beverages and desserts.",
};

export default function MenuPage() {
  return <MenuClient />;
}