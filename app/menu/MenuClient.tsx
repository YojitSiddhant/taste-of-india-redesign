"use client";

import { useMemo, useState } from "react";

type Dish = {
  id: string;
  name: string;
  desc?: string;
  price?: string;
  badges?: string[]; // e.g. ["Bestseller", "Chef Special"]
  spice?: "Mild" | "Medium" | "Spicy";
};

type Category = {
  id: string;
  label: string;
  dishes: Dish[];
};

function DishCard({ dish }: { dish: Dish }) {
  return (
    <div className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md">
      {/* Image placeholder */}
      <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />

      {/* Badges */}
      <div className="mt-4 flex flex-wrap gap-2">
        {(dish.badges ?? []).map((b) => (
          <span
            key={b}
            className={
              b.toLowerCase() === "bestseller"
                ? "rounded-full bg-[var(--brand-100)] px-3 py-1 text-xs font-semibold text-[var(--brand-800)]"
                : "rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700"
            }
          >
            {b}
          </span>
        ))}

        {dish.spice ? (
          <span className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700">
            {dish.spice}
          </span>
        ) : null}
      </div>

      <h3 className="mt-3 text-base font-semibold">{dish.name}</h3>

      {dish.desc ? (
        <p className="mt-2 text-sm text-gray-600">{dish.desc}</p>
      ) : (
        <p className="mt-2 text-sm text-gray-500">
          Description will be added later.
        </p>
      )}

      <div className="mt-5 flex items-center justify-between">
        <p className="text-sm font-semibold text-gray-900">
          {dish.price ?? "₹ —"}
        </p>

        <button
          type="button"
          className="rounded-lg bg-[var(--brand-600)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--brand-700)]"
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default function MenuClient() {
  const categories: Category[] = useMemo(
    () => [
      {
        id: "south",
        label: "South Indian",
        dishes: [
          {
            id: "dosa1",
            name: "Masala Dosa",
            price: "₹120",
            badges: ["Bestseller"],
            spice: "Medium",
          },
          { id: "idli1", name: "Idli Sambar", price: "₹80", spice: "Mild" },
          { id: "uttapam1", name: "Uttapam", price: "₹140" },
        ],
      },
      {
        id: "north",
        label: "North Indian",
        dishes: [
          {
            id: "paneer1",
            name: "Paneer Butter Masala",
            price: "₹240",
            badges: ["Chef Special"],
            spice: "Medium",
          },
          { id: "dal1", name: "Dal Tadka", price: "₹180", spice: "Mild" },
          { id: "naan1", name: "Butter Naan", price: "₹40" },
        ],
      },
      {
        id: "thali",
        label: "Thali",
        dishes: [
          { id: "thali1", name: "Special Veg Thali", price: "₹250", badges: ["Bestseller"] },
          { id: "thali2", name: "Mini Thali", price: "₹180" },
        ],
      },
      {
        id: "chinese",
        label: "Chinese",
        dishes: [
          { id: "noodles1", name: "Hakka Noodles", price: "₹170" },
          { id: "rice1", name: "Veg Fried Rice", price: "₹180" },
          { id: "manchurian1", name: "Veg Manchurian", price: "₹190", spice: "Spicy" },
        ],
      },
      {
        id: "beverages",
        label: "Beverages",
        dishes: [
          { id: "coffee1", name: "Cold Coffee", price: "₹120" },
          { id: "soda1", name: "Fresh Lime Soda", price: "₹70" },
          { id: "lassi1", name: "Sweet Lassi", price: "₹90" },
        ],
      },
    ],
    []
  );

  const [activeCategoryId, setActiveCategoryId] = useState(categories[0]?.id ?? "south");

  const activeCategory = useMemo(
    () => categories.find((c) => c.id === activeCategoryId) ?? categories[0],
    [activeCategoryId, categories]
  );

  const bestsellerDishes = useMemo(() => {
    const all = categories.flatMap((c) => c.dishes.map((d) => ({ ...d, _cat: c.label })));
    return all.filter((d) => (d.badges ?? []).some((b) => b.toLowerCase() === "bestseller"));
  }, [categories]);

  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header */}
        <h1 className="text-3xl font-semibold md:text-4xl">Our Menu</h1>
        <p className="mt-3 max-w-2xl text-gray-600">
          Pure vegetarian South Indian, North Indian, Thali, Chinese, beverages and more.
        </p>

        {/* Order Banner */}
        <div className="mt-10 rounded-2xl border bg-gray-50 p-8 md:flex md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-widest text-gray-500">
              ORDER ONLINE
            </p>
            <h2 className="mt-2 text-xl font-semibold md:text-2xl">
              Quick ordering for pickup & delivery
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Links (Swiggy/Zomato) will be added later.
            </p>
          </div>

          <div className="mt-6 flex gap-3 md:mt-0">
            <button
              type="button"
              className="rounded-lg bg-[var(--brand-600)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
            >
              Order Now
            </button>
            <a
              href="/contact"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              Call / WhatsApp
            </a>
          </div>
        </div>

        {/* Bestseller strip */}
        {bestsellerDishes.length ? (
          <div className="mt-14">
            <p className="text-xs font-semibold tracking-widest text-gray-500">
              BESTSELLERS
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {bestsellerDishes.slice(0, 8).map((d) => (
                <span
                  key={d.id}
                  className="rounded-full bg-[var(--brand-100)] px-3 py-1 text-xs font-semibold text-[var(--brand-800)]"
                  title={String((d as any)._cat ?? "")}
                >
                  {d.name}
                </span>
              ))}
            </div>
          </div>
        ) : null}

        {/* Category Tabs */}
        <div className="mt-14 flex flex-wrap gap-3">
          {categories.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(cat.id)}
                className={
                  isActive
                    ? "rounded-lg bg-[var(--brand-600)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
                    : "rounded-lg border border-gray-300 bg-white px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                }
                type="button"
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Category Title */}
        <div className="mt-10">
          <h2 className="text-2xl font-semibold">{activeCategory?.label}</h2>
          <p className="mt-2 text-sm text-gray-600">
            Items shown below are placeholders — final menu items/prices will be added later.
          </p>
        </div>

        {/* Dish Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(activeCategory?.dishes ?? []).map((dish) => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}