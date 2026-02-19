import Hero from "@/sections/Hero";
import SectionHeading from "@/components/ui/SectionHeading";

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: "Taste of India",
    url: "https://tasteofindiabpl.com",
    telephone: "+91-9827029374",
    priceRange: "₹₹",
    servesCuisine: ["Indian", "South Indian", "North Indian", "Vegetarian"],
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "L-1, Radhakrishna Shopping Complex, Near Sargam Cinema / Metro Gate No. 3, Zone-II, M.P. Nagar",
      addressLocality: "Bhopal",
      addressRegion: "Madhya Pradesh",
      postalCode: "462011",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "23:00",
      },
    ],
  };

  return (
    <div className="w-full bg-white">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <Hero />

      {/* Signature Dishes */}
      <section className="section-padding w-full bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            eyebrow="Signature"
            title="Our Most Loved Dishes"
            subtitle="A few popular picks that customers repeatedly come back for."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {["Paneer Butter Masala", "Masala Dosa", "Special Thali"].map(
              (name) => (
                <div
                  key={name}
                  className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md"
                >
                  <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />
                  <p className="mt-4 font-semibold">{name}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    Image & price will be added later.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding w-full bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            eyebrow="Why us"
            title="Comfort, Hygiene & Authentic Taste"
            subtitle="A premium family dining experience with pure vegetarian food."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {["Pure Veg", "Banquet Hall", "Catering", "Family Friendly"].map(
              (t) => (
                <div
                  key={t}
                  className="rounded-2xl border bg-white p-6 transition hover:shadow-md"
                >
                  <div className="h-10 w-10 rounded-xl bg-[var(--brand-100)]" />
                  <h3 className="mt-4 font-semibold">{t}</h3>
                  <p className="mt-2 text-sm text-gray-600">
                    Content will be refined as per final copy.
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Events & Catering CTA */}
      <section className="section-padding w-full bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border bg-gray-50 p-10 md:flex md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">
                Planning an Event?
              </h2>
              <p className="mt-3 max-w-2xl text-gray-600">
                Banquet booking and catering services for weddings, corporate
                events, kitty parties and more.
              </p>
            </div>

            <div className="mt-6 flex gap-3 md:mt-0">
              <a
                href="/event"
                className="rounded-lg bg-[var(--brand-600)] px-7 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
              >
                View Events
              </a>
              <a
                href="/contact"
                className="rounded-lg border border-gray-300 bg-white px-7 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding w-full bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            eyebrow="Reviews"
            title="What Customers Say"
            subtitle="We’ll add real reviews later — structure is ready."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {["Amazing taste!", "Great ambience.", "Best pure veg!"].map(
              (r, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border bg-white p-6 transition hover:shadow-md"
                >
                  <p className="text-sm text-gray-700">“{r}”</p>
                  <p className="mt-4 text-xs text-gray-500">Customer Name</p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="section-padding w-full bg-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            eyebrow="Gallery"
            title="A Glimpse of Food & Moments"
            subtitle="We will connect real images later. Grid is ready."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-2xl border bg-gray-200"
              />
            ))}
          </div>

          <div className="mt-10">
            <a
              href="/gallery"
              className="inline-flex rounded-lg border border-gray-300 bg-white px-7 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              View Full Gallery
            </a>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section-padding w-full bg-gray-50">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-2xl border bg-white p-10 text-center">
            <h2 className="text-2xl font-semibold md:text-3xl">
              Visit Taste of India Today
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              Pure vegetarian dining in Bhopal with banquet and catering
              services. Call or WhatsApp for quick bookings.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="/contact"
                className="rounded-lg bg-[var(--brand-600)] px-7 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
              >
                Book a Table
              </a>
              <a
                href="/menu"
                className="rounded-lg border border-gray-300 bg-white px-7 py-3 text-sm font-medium text-gray-800 hover:bg-gray-50"
              >
                Explore Menu
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}