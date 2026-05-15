import Image from "next/image";
import Link from "next/link";
import { MobileFrame } from "@/components/shell/MobileFrame";

export default function CartPage() {
  return (
    <MobileFrame className="flex flex-col lg:min-h-dvh lg:flex-row lg:items-stretch">
      <div className="relative h-40 w-full shrink-0 lg:h-auto lg:min-h-dvh lg:w-2/5 lg:max-w-lg">
        <Image
          src="/images/promo-grocery.jpg"
          alt="Корзина покупок"
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 38vw"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col lg:px-10 lg:py-10">
        <div className="px-4 pt-8 pb-4 lg:px-0 lg:pt-0">
          <div className="text-2xl font-extrabold tracking-tight text-zinc-900 lg:text-3xl">
            Корзина
          </div>
          <div className="text-sm text-zinc-500 lg:text-base">Пока тут пусто.</div>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-4 lg:max-w-md lg:px-0">
          <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 lg:p-5">
            Добавь товары из каталога или из акций.
          </div>
          <Link
            href="/"
            className="h-11 rounded-2xl bg-[var(--brand)] text-center text-sm font-semibold leading-[44px] text-white"
          >
            На главную
          </Link>
        </div>
      </div>
    </MobileFrame>
  );
}

