import ProductCard from "./product-card";
import { Product } from "@repo/types";

export default function ProductGrid({ products }: { products: Product[] }) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard product={p} key={p.id} />
      ))}
    </section>
  );
}
