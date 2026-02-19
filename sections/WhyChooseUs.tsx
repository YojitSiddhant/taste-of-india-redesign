const points = [
  { title: "100% Pure Veg", desc: "A wholesome vegetarian experience for everyone." },
  { title: "Fresh Ingredients", desc: "Quality raw materials and daily-prepared food." },
  { title: "Family Friendly", desc: "Comfortable dining for families and groups." },
  { title: "Catering & Events", desc: "Perfect for birthdays, corporate, and gatherings." },
];

export default function WhyChooseUs() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold md:text-3xl">Why Choose Us</h2>
        <p className="mt-2 text-gray-600">
          Clean dining, authentic taste, and great service.
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((p) => (
            <div key={p.title} className="rounded-2xl border bg-gray-50 p-6">
              <div className="h-10 w-10 rounded-xl bg-gray-200" />
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
