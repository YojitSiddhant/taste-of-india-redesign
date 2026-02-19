import Link from "next/link";

export default function GalleryPreview() {
  return (
    <section className="w-full bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Our Gallery
            </h2>
            <p className="mt-2 text-gray-600">
              A glimpse of our food and dining experience.
            </p>
          </div>

          <Link
            href="/gallery"
            className="text-sm font-medium text-gray-700 underline-offset-4 hover:underline"
          >
            View Full Gallery
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <div className="aspect-square rounded-xl bg-gray-200" />
          <div className="aspect-square rounded-xl bg-gray-300" />
          <div className="aspect-square rounded-xl bg-gray-200" />
          <div className="aspect-square rounded-xl bg-gray-300" />
          <div className="aspect-square rounded-xl bg-gray-200" />
          <div className="aspect-square rounded-xl bg-gray-300" />
        </div>
      </div>
    </section>
  );
}
