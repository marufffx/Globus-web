import type { LucideIcon } from "lucide-react";
import { Gift, House, Sparkles, Truck, User } from "lucide-react";

export const MAIN_NAV_ITEMS: readonly {
  href: string;
  label: string;
  Icon: LucideIcon;
}[] = [
  { href: "/", label: "Главная", Icon: House },
  { href: "/delivery", label: "Доставка", Icon: Truck },
  { href: "/promotions", label: "Акции", Icon: Gift },
  { href: "/interesting", label: "Интересное", Icon: Sparkles },
  { href: "/profile", label: "Профиль", Icon: User },
];
