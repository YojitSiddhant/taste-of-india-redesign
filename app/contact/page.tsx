import type { Metadata } from "next";
import {
  Mail,
  MapPin,
  MessageSquare,
  PhoneCall,
  Send,
  User,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Taste of India Bhopal for table booking, catering and banquet hall enquiries. Address: M.P. Nagar, Bhopal. Open all days 9:00 AM–11:00 PM.",
};

export default function ContactPage() {
  const phone = "+919827029374";

  const mapsLink =
    "https://www.google.com/maps/search/?api=1&query=Taste%20of%20India%20Veg%20Restaurant%20Caterer%20Bhopal%20462011";

  const whatsappNumber = "919827029374";
  const whatsappMessage =
    "Hi Taste of India, I want to book a table. Please share availability.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage
  )}`;

  return (
    <section className="section-padding w-full bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <h1 className="text-3xl font-semibold md:text-4xl">
          Contact & Reservations
        </h1>
        <p className="mt-3 text-gray-600">
          Book a table, plan an event, or reach us directly.
        </p>

        {/* Quick Actions */}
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
            className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium hover:bg-gray-50"
          >
            WhatsApp
          </a>

          <a
            href={mapsLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium hover:bg-gray-50"
          >
            <MapPin size={18} />
            Get Directions
          </a>
        </div>

        {/* Two-column layout */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {/* Left: Form */}
          <div className="rounded-2xl border bg-gray-50 p-6">
            <h2 className="text-lg font-semibold">Send a Message</h2>
            <p className="mt-2 text-sm text-gray-600">
              Form submission will be connected later (Phase 2).
            </p>

            <form className="mt-6 space-y-4">
              {/* Name */}
              <div className="relative">
                <User
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-[var(--brand-300)]"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-[var(--brand-300)]"
                />
              </div>

              {/* Subject */}
              <div className="relative">
                <MessageSquare
                  size={18}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-[var(--brand-300)]"
                />
              </div>

              {/* Message */}
              <div className="relative">
                <Send
                  size={18}
                  className="pointer-events-none absolute left-3 top-4 text-gray-500"
                />
                <textarea
                  placeholder="Message"
                  rows={5}
                  className="w-full resize-none rounded-lg border border-gray-300 bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-[var(--brand-300)]"
                />
              </div>

              <button
                type="button"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--brand-600)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--brand-700)]"
              >
                <Send size={18} />
                Submit Message
              </button>
            </form>
          </div>

          {/* Right: Info + Map */}
          <div className="space-y-6">
            <div className="rounded-2xl border bg-gray-50 p-6">
              <h2 className="text-lg font-semibold">Restaurant Details</h2>

              <div className="mt-5 space-y-4 text-sm text-gray-700">
                <div className="flex gap-3">
                  <MapPin
                    size={18}
                    className="mt-0.5 text-[var(--brand-700)]"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Address</p>
                    <p className="mt-1 text-gray-600">
                      L-1, Radhakrishna Shopping Complex, Near Sargam Cinema /
                      Metro Gate No. 3, Zone-II, M.P. Nagar, Bhopal (MP) 462011
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <PhoneCall
                    size={18}
                    className="mt-0.5 text-[var(--brand-700)]"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Phone</p>
                    <p className="mt-1 text-gray-600">
                      <a className="hover:text-black" href={`tel:${phone}`}>
                        +91 98270 29374
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Also: 0755-4272290, 9009131955, 9827447142
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Mail
                    size={18}
                    className="mt-0.5 text-[var(--brand-700)]"
                  />
                  <div>
                    <p className="font-medium text-gray-900">Email</p>
                    <p className="mt-1 text-gray-600">
                      <a
                        className="hover:text-black"
                        href="mailto:tasteofindiampngr@gmail.com"
                      >
                        tasteofindiampngr@gmail.com
                      </a>
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Also: gpradeep.toi@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-6">
              <h2 className="text-lg font-semibold">Location</h2>
              <p className="mt-2 text-sm text-gray-600">
                Open Google Maps for directions.
              </p>

              <a
                href={mapsLink}
                target="_blank"
                rel="noreferrer"
                className="mt-5 block aspect-[4/3] w-full rounded-xl bg-gray-200"
                aria-label="Open location in Google Maps"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}