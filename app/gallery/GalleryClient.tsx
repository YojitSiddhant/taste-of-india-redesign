"use client";

import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";

type Item = {
  id: string;
  title: string;
  tag: "Food" | "Ambience" | "Events";
};

export default function GalleryClient() {
  const items = useMemo<Item[]>(
    () => [
      { id: "1", title: "Dish 1", tag: "Food" },
      { id: "2", title: "Dish 2", tag: "Food" },
      { id: "3", title: "Ambience 1", tag: "Ambience" },
      { id: "4", title: "Ambience 2", tag: "Ambience" },
      { id: "5", title: "Event 1", tag: "Events" },
      { id: "6", title: "Event 2", tag: "Events" },
      { id: "7", title: "Dish 3", tag: "Food" },
      { id: "8", title: "Event 3", tag: "Events" },
      { id: "9", title: "Ambience 3", tag: "Ambience" },
    ],
    []
  );

  const filters = ["All", "Food", "Ambience", "Events"] as const;
  const [active, setActive] = useState<(typeof filters)[number]>("All");

  const visible = items.filter((x) => (active === "All" ? true : x.tag === active));

  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <SectionHeading
          eyebrow="Gallery"
          title="Food, Ambience & Celebrations"
          subtitle="We’ll replace placeholders with real images later. Layout is premium-ready."
        />

        {/* Filters */}
        <div className="mt-10 flex flex-wrap gap-3">
          {filters.map((f) => {
            const isActive = active === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setActive(f)}
                className={
                  isActive
                    ? "rounded-lg bg-[var(--brand-600)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
                    : "rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                }
              >
                {f}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {visible.map((item) => (
            <div
              key={item.id}
              className="group overflow-hidden rounded-2xl border bg-gray-50"
            >
              <div className="aspect-square w-full bg-gray-200 transition group-hover:scale-[1.02]" />
              <div className="p-4">
                <p className="text-sm font-semibold">{item.title}</p>
                <p className="mt-1 text-xs text-gray-500">{item.tag}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}