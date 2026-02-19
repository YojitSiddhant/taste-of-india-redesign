import type { Metadata } from "next";
import GalleryClient from "./GalleryClient";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore Taste of India Bhopal gallery — restaurant ambience, food photos, events and celebrations.",
};

export default function GalleryPage() {
  return <GalleryClient />;
}