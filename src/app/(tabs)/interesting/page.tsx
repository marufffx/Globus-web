import { TopBar } from "@/components/shell/TopBar";
import Image from "next/image";

const BANNERS = [
  {
    tone: "Свежие идеи",
    src: "/images/fresh-vegetables.jpg",
    alt: "Свежие овощи и рецепты",
  },
  {
    tone: "Сезонное меню",
    src: "/images/hero-breakfast.jpg",
    alt: "Завтраки и выпечка",
  },
  {
    tone: "Дом и кухня",
    src: "/images/promo-grocery.jpg",
    alt: "Продукты для дома",
  },
] as const;

export default function InterestingPage() {
  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Интересное" />
      <div className="flex flex-1 flex-col gap-3 px-4 py-4 lg:grid lg:grid-cols-3 lg:gap-4 lg:px-8 lg:py-8">
        {BANNERS.map(({ tone, src, alt }) => (
          <div
            key={src}
            className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200 lg:p-5"
          >
            <div className="relative h-36 overflow-hidden rounded-2xl lg:h-44">
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="mt-3 text-sm font-semibold text-zinc-900 lg:text-base">
              Globus лайфхак · {tone}
            </div>
            <div className="text-sm text-zinc-500 lg:text-base">
              Полезные советы и идеи.
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
