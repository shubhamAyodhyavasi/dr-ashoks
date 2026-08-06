import Header from "@/components/header";
import ProductGrid from "@/components/product-grid";
import { sampleProducts } from "@/data/products";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black">
      <Header />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="mb-6 text-2xl font-semibold">Featured Products</h1>
        <ProductGrid products={sampleProducts} />
      </main>
    </div>
  );
}
