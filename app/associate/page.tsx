import type { Metadata } from "next";
import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  Handshake,
  Building2,
  Truck,
  BadgeCheck,
  Users,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  MapPin,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Associate",
  description:
    "Associate with Taste of India Bhopal for catering partnerships, banquet tie-ups, bulk orders and brand collaborations.",
};

export default function AssociatePage() {
  const phone = "+919827029374";

  const whatsappNumber = "919827029374";
  const whatsappMessage =
    "Hi Taste of India, I want to associate for catering/partnership/bulk orders. Please share details.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Taste%20of%20India%20Veg%20Restaurant%20Caterer%20Bhopal%20462011";

  const partnerTypes = [
    {
      title: "Catering Partnerships",
      desc: "Work with us for events, weddings, corporate and bulk catering orders.",
      icon: Truck,
    },
    {
      title: "Banquet Tie-ups",
      desc: "Collaborate for venue + catering packages with smooth coordination.",
      icon: Building2,
    },
    {
      title: "Corporate / Bulk Orders",
      desc: "Daily meals, meetings, office parties — consistent quality & service.",
      icon: Users,
    },
    {
      title: "Brand Collaborations",
      desc: "Create mutually beneficial promotions and campaigns.",
      icon: Handshake,
    },
  ];

  const benefits = [
    "Trusted pure veg brand with strong local presence",
    "Professional catering team and scalable kitchen operations",
    "Custom menus, packaging and service options",
    "Reliable coordination, on-time delivery and support",
  ];

  const process = [
    {
      title: "Share Requirement",
      desc: "Tell us what you want — event type, expected guests, budget & timeline.",
    },
    {
      title: "We Propose Plan",
      desc: "We share menu options, pricing, service style and suggested setup.",
    },
    {
      title: "Confirm & Execute",
      desc: "Finalize details and we deliver with quality, hygiene and consistency.",
    },
  ];

  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto max-w-6xl px-4">
        {/* Heading */}
        <SectionHeading
          eyebrow="Associate"
          title="Let’s Partner with Taste of India"
          subtitle="Catering partnerships, banquet tie-ups, bulk orders and collaborations — built on quality and trust."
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

        {/* Partner Types */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {partnerTypes.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-100)]">
                  <Icon className="text-[var(--brand-700)]" size={20} />
                </div>
                <h3 className="mt-4 font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Benefits + Image */}
        <div className="mt-24 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="rounded-2xl border bg-gray-50 p-6 card-shadow">
            <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
            <p className="mt-3 text-xs text-gray-500">
              Partnership / catering image will be added here.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Why Partner With Us
            </h2>
            <p className="mt-3 text-gray-600">
              We focus on taste, hygiene and reliability — so partnerships stay
              smooth and long-term.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-gray-700">
              {benefits.map((b) => (
                <li key={b} className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 text-[var(--brand-700)]"
                  />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 rounded-2xl border bg-white p-5">
              <div className="flex items-start gap-3">
                <BadgeCheck
                  size={20}
                  className="mt-0.5 text-[var(--brand-700)]"
                />
                <div>
                  <p className="font-semibold">Fast response</p>
                  <p className="mt-1 text-sm text-gray-600">
                    Share your requirement on WhatsApp and we’ll reply with the
                    best options.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simple Process */}
        <div className="mt-28">
          <SectionHeading
            title="How It Works"
            subtitle="A simple 3-step partnership process."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {process.map((s, idx) => (
              <div
                key={s.title}
                className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--brand-100)] text-sm font-semibold text-[var(--brand-800)]">
                  {idx + 1}
                </div>
                <h3 className="mt-4 font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-20 rounded-2xl border bg-gray-50 p-10 text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Ready to Collaborate?
          </h2>
          <p className="mt-3 text-gray-600">
            Let’s discuss partnership, catering, or bulk order requirements.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--brand-600)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
            >
              <Handshake size={18} />
              Contact Us
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              <MessageCircle size={18} />
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}