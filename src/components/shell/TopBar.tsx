import Link from "next/link";
import { Bell, ShoppingCart, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function TopBar({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "sticky top-0 z-20 w-full bg-[var(--brand)] text-white",
        className,
      )}
    >
      <div className="px-4 pt-4 pb-3 lg:px-8 lg:pt-5 lg:pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="truncate text-[22px] font-semibold tracking-tight lg:text-2xl">
            {title}
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
              aria-label="Профиль"
            >
              <User className="size-5" />
            </Link>
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
              aria-label="Уведомления"
            >
              <Bell className="size-5" />
            </button>
            <Link
              href="/cart"
              className="inline-flex size-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
              aria-label="Корзина"
            >
              <ShoppingCart className="size-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

