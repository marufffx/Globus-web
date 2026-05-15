import { TopBar } from "@/components/shell/TopBar";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { LogOut } from "lucide-react";

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = supabase ? await supabase.auth.getUser() : { data: { user: null } };

  return (
    <div className="flex flex-1 flex-col">
      <TopBar title="Профиль" />
      <div className="flex flex-1 flex-col gap-4 px-4 py-4 lg:px-8 lg:py-8">
        {!supabase ? (
          <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200">
            <div className="text-base font-semibold text-zinc-900">
              Нужна настройка авторизации
            </div>
            <div className="mt-1 text-sm text-zinc-500">
              Заполни <span className="font-mono">.env.local</span> значениями
              Supabase (URL и anon key).
            </div>
          </div>
        ) : null}
        <div className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200">
          <div className="text-sm text-zinc-500">Вы вошли как</div>
          <div className="mt-1 text-base font-semibold text-zinc-900">
            {user?.email ?? user?.phone ?? "—"}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <Link
              href="/card"
              className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900"
            >
              Моя карта
            </Link>
            <Link
              href="/orders"
              className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-900"
            >
              Заказы
            </Link>
          </div>
        </div>

        <form action="/auth/logout" method="post">
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white"
          >
            <LogOut className="size-4" />
            Выйти
          </button>
        </form>
      </div>
    </div>
  );
}

