import { TopBar } from "@/components/shell/TopBar";
import Image from "next/image";

function PromoCard({
  title,
  src,
  alt,
}: {
  title: string;
  src: string;
  alt: string;
}) {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 lg:p-5">
      <div className="text-sm font-semibold text-zinc-900 lg:text-base">{title}</div>
      <div className="relative mt-2 h-28 overflow-hidden rounded-2xl lg:h-40">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
      </div>
      <div className="mt-2 text-sm text-zinc-500 lg:text-base">
        Скидки, новинки и специальные предложения.
      </div>
    </div>
  );
}

const PROMOS = [
  {
    title: "Акционная газета",
    src: "/images/promo-grocery.jpg",
    alt: "Акции на свежие продукты",
  },
  {
    title: "Специальные предложения",
    src: "/images/supermarket.jpg",
    alt: "Специальные предложения в магазине",
  },
  {
    title: "Купоны и бонусы",
    src: "/images/fresh-vegetables.jpg",
    alt: "Бонусы на овощи и фрукты",
  },
] as const;

export default function PromotionsPage() {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Акции" />
      <div className="flex flex-1 flex-col gap-3 px-4 py-4 lg:grid lg:grid-cols-3 lg:gap-4 lg:px-8 lg:py-8">
        {PROMOS.map((p) => (
          <PromoCard key={p.title} {...p} />
        ))}
      </div>
    </div>
  );
}
