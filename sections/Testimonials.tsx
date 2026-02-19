const reviews = [
  {
    name: "Customer",
    text: "Great taste and amazing service. Perfect for family dining.",
  },
  {
    name: "Customer",
    text: "Clean ambience and delicious food. South Indian is a must try!",
  },
  {
    name: "Customer",
    text: "Good portion size and authentic flavors. Will visit again.",
  },
];

export default function Testimonials() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Loved by Customers
            </h2>
            <p className="mt-2 text-gray-600">
              We’ll show real Google reviews here later.
            </p>
          </div>

          <div className="rounded-xl border bg-gray-50 px-4 py-3 text-sm text-gray-700">
            ⭐ 4.x Rating on Google (placeholder)
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {reviews.map((r, idx) => (
            <div key={idx} className="rounded-2xl border bg-gray-50 p-6">
              <p className="text-sm text-gray-700">“{r.text}”</p>
              <p className="mt-4 text-sm font-medium">{r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
