import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main className="min-h-screen w-full bg-[#FBEBEC]">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-5">
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </section>
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            className="w-full rounded-full bg-sky-800 px-9 py-3 text-sm font-semibold uppercase tracking-wide text-white transition-colors duration-200 hover:bg-sky-900 sm:w-auto"
          >
            смотреть всю коллекцию
          </button>
        </div>
      </div>
    </main>
  );
}
