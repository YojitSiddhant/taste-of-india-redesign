import Link from "next/link";

export default function EventsBanner() {
  return (
    <section className="w-full bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-20">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-semibold md:text-4xl">
            Hosting an Event?
          </h2>
          <p className="mt-4 text-gray-300">
            From birthday parties to corporate gatherings and wedding catering,
            we provide customized vegetarian menus and seamless service.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="rounded-lg bg-white px-6 py-3 text-sm font-medium text-black transition hover:opacity-90"
            >
              Book Catering
            </Link>

            <a
              href="tel:+910000000000"
              className="rounded-lg border border-gray-400 px-6 py-3 text-sm font-medium transition hover:bg-white hover:text-black"
            >
              Call for Inquiry
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
