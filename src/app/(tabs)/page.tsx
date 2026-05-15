import { TopBar } from "@/components/shell/TopBar";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, ScanLine } from "lucide-react";

function Chip({
  title,
  subtitle,
  src,
  alt,
}: {
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}) {
  return (
    <button
      type="button"
      className="flex min-w-[92px] flex-col items-center gap-2 lg:min-w-[118px]"
    >
      <div className="relative size-16 overflow-hidden rounded-full bg-white/70 ring-2 ring-white/80 shadow-sm lg:size-[4.75rem]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 64px, 76px"
        />
      </div>
      <div className="text-center">
        <div className="text-xs font-semibold text-zinc-900">{title}</div>
        <div className="text-[11px] text-zinc-500">{subtitle}</div>
      </div>
    </button>
  );
}

function SectionTitle({
  left,
  rightHref,
}: {
  left: string;
  rightHref?: string;
}) {
  return (
    <div className="flex items-center justify-between">
      <div className="text-base font-semibold text-zinc-900 lg:text-lg">{left}</div>
      {rightHref ? (
        <Link
          href={rightHref}
          className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--brand)]"
        >
          Все <ArrowRight className="size-4" />
        </Link>
      ) : null}
    </div>
  );
}

const FLYER_IMAGES = [
  { src: "/images/promo-grocery.jpg", alt: "Витрина с овощами и фруктами" },
  { src: "/images/supermarket.jpg", alt: "Продукты в магазине" },
  { src: "/images/hero-breakfast.jpg", alt: "Завтрак и свежая выпечка" },
] as const;

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Привет, Маруф" />

      <div className="bg-[var(--brand)] px-4 pb-4 lg:px-8 lg:pb-6">
        <div className="flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:flex-wrap lg:overflow-visible [&::-webkit-scrollbar]:hidden">
          <Chip
            title="Главный герой!"
            subtitle="Глобус батыр"
            src="/images/hero-breakfast.jpg"
            alt="Завтрак"
          />
          <Chip
            title="Мой O!"
            subtitle="кэшбэк"
            src="/images/promo-grocery.jpg"
            alt="Продукты"
          />
          <Chip
            title="Товар дня!"
            subtitle="выгодно"
            src="/images/fresh-vegetables.jpg"
            alt="Овощи"
          />
          <Chip
            title="Новинки"
            subtitle="вкусно"
            src="/images/game-snacks.jpg"
            alt="Закуски"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-4 px-4 py-4 lg:gap-6 lg:px-8 lg:py-8">
        <div className="grid gap-3 rounded-3xl bg-[var(--brand-2)] p-4 text-white shadow-sm lg:grid-cols-[1fr_min(280px,32%)] lg:items-center lg:p-6">
          <div className="flex flex-col justify-between">
            <div className="text-2xl font-extrabold tracking-tight lg:text-3xl">
              0 бонусов
            </div>
            <div className="mt-2 text-sm text-white/90 lg:text-base">
              Подключи карту, копи бонусы и оплачивай покупки.
            </div>
            <Link
              href="/profile"
              className="mt-3 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-zinc-900"
            >
              Привязать карту <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/90 lg:aspect-auto lg:h-48">
            <Image
              src="/images/delivery-box.jpg"
              alt="Доставка продуктов"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 320px"
              priority
            />
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm lg:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="text-lg font-extrabold tracking-tight text-zinc-900 lg:text-xl">
                GLOBUS GAME
              </div>
              <div className="text-sm text-zinc-500 lg:text-base">
                Играй и получай приятные бонусы.
              </div>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-full bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white"
            >
              Давай поиграем!
            </button>
          </div>
          <div className="relative mt-3 h-28 overflow-hidden rounded-2xl lg:h-36">
            <Image
              src="/images/game-snacks.jpg"
              alt="Globus Game — награды и бонусы"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 900px"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-2 lg:gap-4">
          <button
            type="button"
            className="flex items-center gap-3 rounded-3xl bg-[var(--brand-2)] px-4 py-5 text-left text-white shadow-sm lg:px-6 lg:py-6"
          >
            <div className="rounded-2xl bg-white/15 p-2">
              <ScanLine className="size-6" />
            </div>
            <div>
              <div className="font-semibold lg:text-lg">Проверить цену</div>
              <div className="text-xs text-white/85 lg:text-sm">
                Сканируй штрих‑код
              </div>
            </div>
          </button>
          <button
            type="button"
            className="flex items-center gap-3 rounded-3xl bg-[var(--brand)] px-4 py-5 text-left text-white shadow-sm lg:px-6 lg:py-6"
          >
            <div className="rounded-2xl bg-white/15 p-2">
              <Heart className="size-6" />
            </div>
            <div>
              <div className="font-semibold lg:text-lg">Любимые товары</div>
              <div className="text-xs text-white/85 lg:text-sm">
                Быстро в корзину
              </div>
            </div>
          </button>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm lg:p-6">
          <SectionTitle left="Акционная газета" rightHref="/promotions" />
          <div className="mt-3 flex gap-3 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-3 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
            {FLYER_IMAGES.map(({ src, alt }) => (
              <div
                key={src}
                className="relative h-28 w-48 shrink-0 overflow-hidden rounded-2xl lg:h-36 lg:w-full"
              >
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 192px, 33vw"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-zinc-200 bg-white p-4 shadow-sm lg:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="text-base font-semibold text-zinc-900 lg:text-lg">
                Начнём покупки?
              </div>
              <div className="text-sm text-zinc-500 lg:text-base">
                Оформи доставку продуктов в удобное время.
              </div>
            </div>
            <Link
              href="/delivery"
              className="inline-flex shrink-0 justify-center rounded-full bg-[var(--brand)] px-5 py-2.5 text-center text-sm font-semibold text-white sm:w-auto"
            >
              Оформить
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
