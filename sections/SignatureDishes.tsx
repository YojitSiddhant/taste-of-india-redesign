const dishes = [
  { name: "Paneer Butter Masala", desc: "Rich, creamy, and authentic.", price: "₹—" },
  { name: "Masala Dosa", desc: "Crispy dosa with spicy potato filling.", price: "₹—" },
  { name: "Veg Biryani", desc: "Aromatic rice with fresh spices.", price: "₹—" },
  { name: "Special Thali", desc: "A complete meal for the family.", price: "₹—" },
];

export default function SignatureDishes() {
  return (
    <section className="w-full bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold md:text-3xl">
              Signature Dishes
            </h2>
            <p className="mt-2 text-gray-600">
              Popular picks loved by our customers.
            </p>
          </div>
          <a
            href="/menu"
            className="text-sm font-medium text-gray-700 underline-offset-4 hover:underline"
          >
            View Full Menu
          </a>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {dishes.map((d) => (
            <div
              key={d.name}
              className="rounded-2xl border bg-white p-5 shadow-sm"
            >
              <div className="aspect-[4/3] w-full rounded-xl bg-gray-100" />
              <div className="mt-4 flex items-start justify-between gap-3">
                <h3 className="font-semibold">{d.name}</h3>
                <span className="text-sm text-gray-600">{d.price}</span>
              </div>
              <p className="mt-2 text-sm text-gray-600">{d.desc}</p>
              <button className="mt-4 w-full rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium hover:bg-gray-50">
                Order
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
