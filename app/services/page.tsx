import Link from "next/link";
import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Car,
  Utensils,
  Package,
  PartyPopper,
  CheckCircle2,
  MapPin,
  PhoneCall,
  MessageCircle,
  Sparkles,
  Star,
  ShieldCheck,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Taste of India Bhopal services — dine-in, takeaway, drive-through, banquet hall and catering for weddings and corporate events.",
};

export default function ServicesPage() {
  const phone = "+919827029374";

  const whatsappNumber = "919827029374";
  const whatsappMessage =
    "Hi Taste of India, I want to enquire about services (dine-in / takeaway / delivery / catering). Please share details.";

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Taste%20of%20India%20Veg%20Restaurant%20Caterer%20Bhopal%20462011";

  const serviceOptions = [
    {
      title: "Kitty Hall",
      desc: "Elegant Kitty Hall, perfect for intimate gatherings and celebrations.",
      icon: PartyPopper,
    },
    {
      title: "Drive-through",
      desc: "Quick pickup from your car without stepping out.",
      icon: Car,
    },
    {
      title: "Dine-in",
      desc: "Relaxed, family-friendly interiors with great service.",
      icon: Utensils,
    },
    {
      title: "Takeaway",
      desc: "Freshly packed orders, ready right on time.",
      icon: Package,
    },
  ];

  const blocks = [
    {
      title: "Enjoy Fresh Air & Open Sky",
      desc: "Spacious outdoor seating with perfect lighting, plants and a chill vibe — ideal for evenings, friends meetups and casual hangouts.",
      bullets: [
        "Comfortable chairs & wide tables",
        "Evening lighting & relaxing music",
        "Great for groups & couples",
      ],
      imageSide: "left" as const,
    },
    {
      title: "Comfortable Indoor Dining",
      desc: "Air-conditioned hall, cozy seating and welcoming staff.",
      bullets: [
        "Premium ambience & decor",
        "Separate family & group area",
        "Music at a comfortable volume",
      ],
      imageSide: "right" as const,
    },
    {
      title: "Order. Pick. Go.",
      desc: "Running short on time? Place your order and pick it up hot & fresh.",
      bullets: [
        "Neatly packed, spill-proof boxes",
        "Minimal waiting time",
        "Perfect for home or office meals",
      ],
      imageSide: "left" as const,
    },
    {
      title: "Safe & Hygienic Home Delivery",
      desc: "Prepared safely, packed securely and delivered at your doorstep.",
      bullets: [
        "Sealed & sanitized packaging",
        "Digital / UPI payment options",
        "Live status via delivery apps",
      ],
      imageSide: "right" as const,
    },
  ];

  const experienceCards = [
    {
      title: "Premium Quality Food",
      desc: "Every dish is prepared with authentic ingredients & fresh produce.",
      icon: Star,
    },
    {
      title: "Comfortable Seating",
      desc: "Modern interiors, cozy chairs, soothing ambiance.",
      icon: Users,
    },
    {
      title: "Perfect Ambience",
      desc: "Warm lighting & soft music for a relaxing time.",
      icon: Sparkles,
    },
    {
      title: "Hygiene First",
      desc: "Clean kitchen practices and safe food handling.",
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto max-w-6xl px-4">
        {/* Page Heading */}
        <SectionHeading
          eyebrow="Our Services"
          title="We Serve You The Way You Like"
          subtitle="Experience the best food, hospitality & comfort — all in one place."
        />

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href={`tel:${phone}`}
            className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-600)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
          >
            <PhoneCall size={18} />
            Call Now
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>

          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
          >
            <MapPin size={18} />
            Get Directions
          </a>
        </div>

        {/* Service Options */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {serviceOptions.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-100)]">
                  <Icon className="text-[var(--brand-700)]" size={20} />
                </div>

                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Feature Blocks */}
        <div className="mt-24 space-y-20">
          {blocks.map((b) => {
            const image = (
              <div className="rounded-2xl border bg-gray-50 p-4 card-shadow">
                <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
              </div>
            );

            const content = (
              <div>
                <h3 className="text-2xl font-semibold md:text-3xl">{b.title}</h3>

                <p className="mt-4 text-gray-600">{b.desc}</p>

                <ul className="mt-6 space-y-3 text-sm text-gray-700">
                  {b.bullets.map((item) => (
                    <li key={item} className="flex gap-3">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 text-[var(--brand-700)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );

            return (
              <div
                key={b.title}
                className="grid gap-10 md:grid-cols-2 md:items-center"
              >
                {b.imageSide === "left" ? (
                  <>
                    {image}
                    {content}
                  </>
                ) : (
                  <>
                    {content}
                    {image}
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Experience Section */}
        <div className="mt-28 text-center">
          <SectionHeading
            align="center"
            title="Enhancing Your Dining Experience"
            subtitle="We combine great taste with unmatched hospitality."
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

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-600)] px-7 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
            >
              <MessageCircle size={18} />
              Book / Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}