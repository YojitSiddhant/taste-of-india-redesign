type DishCardProps = {
  name: string;
  description: string;
  price: string;
  isBestseller?: boolean;
};

export default function DishCard({
  name,
  description,
  price,
  isBestseller = false,
}: DishCardProps) {
  return (
    <div className="rounded-2xl border bg-gray-50 p-6">
      <div className="relative">
        <div className="aspect-[4/3] w-full rounded-xl bg-gray-200" />

        {/* Veg Badge */}
        <div className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-800 shadow-sm">
          Pure Veg
        </div>

        {/* Bestseller Tag */}
        {isBestseller ? (
          <div className="absolute right-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-medium text-white">
            Bestseller
          </div>
        ) : null}
      </div>

      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="font-semibold">{name}</h3>
        <span className="text-sm text-gray-600">{price}</span>
      </div>

      <p className="mt-2 text-sm text-gray-600">{description}</p>

      <button className="mt-4 w-full rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:opacity-90">
        Order
      </button>
    </div>
  );
}