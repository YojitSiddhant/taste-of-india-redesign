import Link from "next/link";

export default function FinalCTA() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-2xl border bg-gray-50 p-8 md:p-10">
          <h2 className="text-2xl font-semibold md:text-3xl">
            Ready to Visit Taste of India?
          </h2>
          <p className="mt-3 text-gray-600">
            Book a table, plan an event, or place an order — we’re just one click away.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-black px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
            >
              Book a Table
            </Link>

            <a
              href="tel:+910000000000"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium transition hover:bg-gray-100"
            >
              Call Now
            </a>

            <Link
              href="#"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-medium transition hover:bg-gray-100"
            >
              Order Online
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
