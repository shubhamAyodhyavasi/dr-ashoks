// Image placeholder — keep simple to avoid missing assets
import { Product } from "@repo/types";
import { Button } from "@/components/ui/button";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex flex-col rounded-lg border bg-white p-4 shadow-sm dark:bg-[#0b0b0b]">
      <div className="mb-3 flex h-40 items-center justify-center overflow-hidden rounded-md bg-gray-100 dark:bg-zinc-900">
        <div className="text-sm text-zinc-500">Image</div>
      </div>
      <h3 className="text-sm font-medium text-zinc-900 dark:text-zinc-50">{product.title}</h3>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-semibold">${product.price.toFixed(2)}</span>
        <Button size="sm">Add</Button>
      </div>
    </article>
  );
}
