import { TopBar } from "@/components/shell/TopBar";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ShoppingBag, Timer } from "lucide-react";

export default function DeliveryPage() {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Доставка" />
      <div className="flex flex-1 flex-col gap-4 px-4 py-4 lg:px-8 lg:py-8">
        <div className="relative aspect-[21/9] max-h-56 w-full overflow-hidden rounded-3xl bg-zinc-200 lg:max-h-72">
          <Image
            src="/images/delivery-box.jpg"
            alt="Доставка заказа до двери"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, calc(100rem - 14rem)"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white lg:bottom-6 lg:left-8">
            <div className="text-lg font-bold lg:text-2xl">Доставка по городу</div>
            <div className="text-sm text-white/90 lg:text-base">
              Удобные слоты и бережная упаковка.
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 lg:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="rounded-2xl bg-zinc-100 p-2 sm:shrink-0">
              <MapPin className="size-6 text-zinc-700" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-zinc-900 lg:text-base">
                Адрес доставки
              </div>
              <div className="text-sm text-zinc-500 lg:text-base">
                Укажи адрес в Бишкеке, Оше и рядом.
              </div>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-full bg-[var(--brand)] px-4 py-2 text-sm font-semibold text-white"
            >
              Выбрать
            </button>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-orange-100 to-amber-50 p-4 shadow-sm ring-1 ring-orange-200/60 lg:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white/70 p-2">
              <Timer className="size-6 text-orange-600" />
            </div>
            <div className="flex-1">
              <div className="text-base font-semibold text-zinc-900 lg:text-lg">
                Быстрая доставка
              </div>
              <div className="text-sm text-zinc-600 lg:text-base">
                Слоты доставки и сборка заказа — всё в одном месте.
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 lg:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="rounded-2xl bg-emerald-50 p-2 sm:shrink-0">
              <ShoppingBag className="size-6 text-emerald-700" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-base font-semibold text-zinc-900 lg:text-lg">
                Собери корзину
              </div>
              <div className="text-sm text-zinc-500 lg:text-base">
                Выбери товары — мы привезём к двери.
              </div>
            </div>
            <Link
              href="/"
              className="shrink-0 rounded-full border border-zinc-200 bg-white px-4 py-2 text-center text-sm font-semibold text-zinc-900"
            >
              На главную
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
