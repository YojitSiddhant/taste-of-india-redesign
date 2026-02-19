import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  PartyPopper,
  Briefcase,
  Cake,
  HeartHandshake,
  PhoneCall,
  MapPin,
  MessageCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Events & Banquet",
  description:
    "Book Taste of India Bhopal banquet hall and catering services for weddings, birthdays, corporate events, kitty parties and celebrations.",
};

export default function EventPage() {
  const phone = "+919827029374";

  const whatsappNumber = "919827029374";
  const whatsappMessage =
    "Hi Taste of India, I want to enquire about banquet / event booking. Please share details.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Taste%20of%20India%20Veg%20Restaurant%20Caterer%20Bhopal%20462011";

  const eventTypes = [
    {
      title: "Weddings",
      desc: "Elegant vegetarian catering for memorable wedding celebrations.",
      icon: HeartHandshake,
    },
    {
      title: "Corporate Events",
      desc: "Professional catering for conferences, meetings & seminars.",
      icon: Briefcase,
    },
    {
      title: "Birthday Parties",
      desc: "Celebrate special moments with delicious food & great service.",
      icon: Cake,
    },
    {
      title: "Kitty Parties",
      desc: "Perfect venue for cozy and enjoyable gatherings.",
      icon: PartyPopper,
    },
  ];

  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Header */}
        <h1 className="text-3xl font-semibold md:text-4xl">
          Banquet & Event Services
        </h1>
        <p className="mt-3 text-gray-600">
          Celebrate your special moments with authentic pure veg cuisine.
        </p>

        {/* Hero Block */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-center">
          <div className="rounded-2xl border bg-gray-50 p-6 card-shadow">
            <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
            <p className="mt-3 text-xs text-gray-500">
              Replace with banquet hall image.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Premium Banquet Hall in Bhopal
            </h2>

            <p className="mt-4 text-gray-600">
              Our spacious and well-decorated banquet hall is ideal for
              weddings, conferences, birthday parties and corporate events. With
              professional catering, hygienic cooking and experienced staff, we
              ensure your event is seamless and memorable.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-gray-700">
              {[
                "Spacious air-conditioned hall",
                "Customizable catering menu",
                "Experienced service team",
                "Perfect for 50–500 guests",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 text-[var(--brand-700)]"
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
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
          </div>
        </div>

        {/* Event Types */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Events We Cater
          </h2>
          <p className="mt-3 text-gray-600">
            We provide catering & banquet services for all types of gatherings.
          </p>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eventTypes.map((e) => {
              const Icon = e.icon;
              return (
                <div
                  key={e.title}
                  className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--brand-100)]">
                    <Icon className="text-[var(--brand-700)]" size={20} />
                  </div>
                  <h3 className="mt-4 font-semibold">{e.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{e.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-20 rounded-2xl border bg-gray-50 p-10 text-center">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Let’s Plan Your Event
          </h2>
          <p className="mt-3 text-gray-600">
            Contact us today to discuss menu options, hall booking and catering
            packages.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-[var(--brand-600)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
            >
              Contact Us
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              WhatsApp Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}