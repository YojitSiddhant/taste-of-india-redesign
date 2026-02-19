import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  UtensilsCrossed,
  PartyPopper,
  Car,
  Package,
  CheckCircle2,
  Star,
  Users,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About",
  description:
    "Taste of India Bhopal is a premium pure vegetarian restaurant offering dine-in, takeaway, catering and banquet services in M.P. Nagar.",
};

export default function AboutPage() {
  const highlights = [
    {
      title: "Pure Vegetarian",
      desc: "Authentic flavors prepared with high-quality vegetarian ingredients.",
      icon: UtensilsCrossed,
    },
    {
      title: "Banquet & Events",
      desc: "Perfect venue for kitty parties, birthdays and corporate gatherings.",
      icon: PartyPopper,
    },
    {
      title: "Ample Parking",
      desc: "Convenient parking and easy access in M.P. Nagar.",
      icon: Car,
    },
    {
      title: "Parcel & Takeaway",
      desc: "Freshly packed meals for home and office.",
      icon: Package,
    },
  ];

  const whyPoints = [
    "Authentic South & North Indian pure veg cuisine",
    "Family-friendly ambience with premium interiors",
    "Hygiene-first kitchen and safe food handling",
    "Experienced staff and fast service",
  ];

  const experienceCards = [
    {
      title: "Premium Quality Food",
      desc: "Fresh ingredients, consistent taste and authentic recipes.",
      icon: Star,
    },
    {
      title: "Comfortable Seating",
      desc: "Spacious layout with cozy seating for families and groups.",
      icon: Users,
    },
    {
      title: "Perfect Ambience",
      desc: "Warm lighting and relaxing music for great dining experience.",
      icon: Sparkles,
    },
    {
      title: "Hygiene First",
      desc: "Clean kitchen practices and strict safety standards.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto max-w-6xl px-4">
        {/* Page Heading */}
        <SectionHeading
          eyebrow="About Us"
          title="Taste, Tradition & Hospitality"
          subtitle="Taste of India brings together authentic flavors, warm service and a premium pure vegetarian dining experience in Bhopal."
        />

        {/* Story Section */}
        <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="rounded-2xl border bg-gray-50 p-6 card-shadow">
            <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
            <p className="mt-3 text-xs text-gray-500">
              Restaurant image will be added here.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              A Premium Pure Veg Destination in Bhopal
            </h2>
            <p className="mt-4 text-gray-600">
              Located in the heart of M.P. Nagar, Taste of India is known for
              serving high-quality vegetarian cuisine with consistency and
              warmth. From everyday family dinners to grand celebrations, we
              ensure every guest leaves satisfied.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-gray-700">
              {whyPoints.map((p) => (
                <li key={p} className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 text-[var(--brand-700)]"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Highlights */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((h) => {
            const Icon = h.icon;
            return (
              <div
                key={h.title}
                className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-100)]">
                  <Icon className="text-[var(--brand-700)]" size={20} />
                </div>
                <h3 className="mt-4 font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{h.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Experience Section */}
        <div className="mt-28 text-center">
          <SectionHeading
            align="center"
            title="Enhancing Your Dining Experience"
            subtitle="We combine exceptional taste with unmatched hospitality."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experienceCards.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
                >
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-100)]">
                    <Icon className="text-[var(--brand-700)]" size={20} />
                  </div>
                  <h3 className="mt-4 font-semibold">{c.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 rounded-2xl border bg-gray-50 p-10 text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Visit Us Today
          </h2>
          <p className="mt-3 text-gray-600">
            Experience authentic vegetarian cuisine with comfort and elegance.
          </p>

          <div className="mt-6">
            <a
              href="/contact"
              className="inline-flex items-center rounded-lg bg-[var(--brand-600)] px-7 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
            >
              Contact & Book Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}