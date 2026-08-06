import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="w-full border-b bg-white/50 px-6 py-4 backdrop-blur dark:bg-black/50">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        <Link href="/" className="text-lg font-semibold">Shop</Link>
        <nav className="flex items-center gap-3">
          <Link href="/products" className="text-sm text-zinc-700 dark:text-zinc-200">Products</Link>
          <Button variant="ghost" size="sm">Cart (0)</Button>
        </nav>
      </div>
    </header>
  )
}
