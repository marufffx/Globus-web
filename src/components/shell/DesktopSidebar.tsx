"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import { MAIN_NAV_ITEMS } from "./main-nav";

export function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col border-r border-zinc-200 bg-white lg:flex">
      <div className="flex h-full flex-col px-3 py-6">
        <Link
          href="/"
          className="px-3 text-xl font-extrabold tracking-tight text-[var(--brand)]"
        >
          Globus
        </Link>
        <p className="mt-1 px-3 text-xs text-zinc-500">Онлайн‑маркет</p>

        <nav className="mt-8 flex flex-col gap-1" aria-label="Основное меню">
          {MAIN_NAV_ITEMS.map(({ href, label, Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900",
                  active && "bg-orange-50 text-[var(--brand)]",
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="size-5 shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-zinc-100 pt-4">
          <Link
            href="/cart"
            className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900"
          >
            <ShoppingCart className="size-5 shrink-0" />
            Корзина
          </Link>
        </div>
      </div>
    </aside>
  );
}
