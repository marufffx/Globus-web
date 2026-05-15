"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { createClient } from "@/lib/supabase/client";
import { MobileFrame } from "@/components/shell/MobileFrame";
import { cn } from "@/lib/utils";

const emailSchema = z.object({
  email: z.string().email("Введите корректный email"),
  code: z.string().trim().optional(),
});

function normalizeKgPhone(input: string) {
  const digits = input.replace(/[^\d+]/g, "").replace(/\s+/g, "");
  if (digits.startsWith("996") && !digits.startsWith("+")) return `+${digits}`;
  return digits;
}

const phoneSchema = z.object({
  phone: z
    .string()
    .min(1, "Введите номер")
    .transform((v) => normalizeKgPhone(v))
    .refine((v) => /^\+996\d{9}$/.test(v), "Номер должен быть в формате +996XXXXXXXXX"),
  code: z.string().trim().optional(),
});

type EmailForm = z.infer<typeof emailSchema>;
type PhoneForm = z.infer<typeof phoneSchema>;

export default function AuthPage() {
  const [tab, setTab] = useState<"phone" | "email">("phone");
  const [phase, setPhase] = useState<"request" | "verify">("request");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const supabase = useMemo(() => createClient(), []);

  const emailForm = useForm<EmailForm>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "", code: "" },
  });

  const phoneForm = useForm<PhoneForm>({
    resolver: zodResolver(phoneSchema),
    defaultValues: { phone: "+996", code: "" },
  });

  async function requestEmail(values: EmailForm) {
    setBusy(true);
    setMessage(null);
    try {
      if (!supabase) throw new Error("Supabase не настроен (.env.local).");
      const origin = window.location.origin;
      const { error } = await supabase.auth.signInWithOtp({
        email: values.email,
        options: {
          emailRedirectTo: `${origin}/auth/callback`,
        },
      });
      if (error) throw error;
      setPhase("verify");
      setMessage("Мы отправили письмо. Введите код из письма или откройте magic‑link.");
    } catch (e: any) {
      setMessage(e?.message ?? "Не удалось отправить письмо");
    } finally {
      setBusy(false);
    }
  }

  async function verifyEmail(values: EmailForm) {
    setBusy(true);
    setMessage(null);
    try {
      if (!supabase) throw new Error("Supabase не настроен (.env.local).");
      const token = (values.code ?? "").trim();
      if (!token) {
        setMessage("Введите код из письма.");
        return;
      }
      const { error } = await supabase.auth.verifyOtp({
        email: values.email,
        token,
        type: "email",
      });
      if (error) throw error;
      window.location.href = "/profile";
    } catch (e: any) {
      setMessage(e?.message ?? "Неверный код");
    } finally {
      setBusy(false);
    }
  }

  async function requestPhone(values: PhoneForm) {
    setBusy(true);
    setMessage(null);
    try {
      if (!supabase) throw new Error("Supabase не настроен (.env.local).");
      const { error } = await supabase.auth.signInWithOtp({
        phone: values.phone,
        options: { channel: "sms" },
      });
      if (error) throw error;
      setPhase("verify");
      setMessage("Код отправлен по SMS. Введите его ниже.");
    } catch (e: any) {
      setMessage(e?.message ?? "Не удалось отправить SMS");
    } finally {
      setBusy(false);
    }
  }

  async function verifyPhone(values: PhoneForm) {
    setBusy(true);
    setMessage(null);
    try {
      if (!supabase) throw new Error("Supabase не настроен (.env.local).");
      const token = (values.code ?? "").trim();
      if (!token) {
        setMessage("Введите код из SMS.");
        return;
      }
      const { error } = await supabase.auth.verifyOtp({
        phone: values.phone,
        token,
        type: "sms",
      });
      if (error) throw error;
      window.location.href = "/profile";
    } catch (e: any) {
      setMessage(e?.message ?? "Неверный код");
    } finally {
      setBusy(false);
    }
  }

  function resetFlow(nextTab: "phone" | "email") {
    setTab(nextTab);
    setPhase("request");
    setMessage(null);
    emailForm.reset({ email: "", code: "" });
    phoneForm.reset({ phone: "+996", code: "" });
  }

  return (
    <MobileFrame className="flex flex-col lg:min-h-dvh lg:flex-row lg:items-stretch">
      <div className="relative h-48 w-full shrink-0 lg:h-auto lg:min-h-dvh lg:w-[44%] lg:max-w-xl">
        <Image
          src="/images/fresh-vegetables.jpg"
          alt="Свежие продукты Globus"
          fill
          className="object-cover"
          priority
          sizes="(max-width: 1024px) 100vw, 40vw"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="bg-[var(--brand)] px-4 pt-8 pb-5 text-white lg:px-10 lg:pt-10 lg:pb-7">
          <div className="text-2xl font-extrabold tracking-tight lg:text-3xl">
            Вход в Globus
          </div>
          <div className="mt-1 text-sm text-white/90 lg:text-base">
            Авторизация по email или телефону Кыргызстана (+996) по коду.
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-4 px-4 py-5 lg:max-w-lg lg:px-10 lg:py-8">
        <div className="grid grid-cols-2 rounded-2xl bg-white p-1 shadow-sm ring-1 ring-zinc-200">
          <button
            type="button"
            onClick={() => resetFlow("phone")}
            className={cn(
              "rounded-xl px-3 py-2 text-sm font-semibold",
              tab === "phone"
                ? "bg-zinc-900 text-white"
                : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            Телефон +996
          </button>
          <button
            type="button"
            onClick={() => resetFlow("email")}
            className={cn(
              "rounded-xl px-3 py-2 text-sm font-semibold",
              tab === "email"
                ? "bg-zinc-900 text-white"
                : "text-zinc-600 hover:text-zinc-900",
            )}
          >
            Email
          </button>
        </div>

        {tab === "phone" ? (
          <form
            className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200"
            onSubmit={phoneForm.handleSubmit(
              phase === "request" ? requestPhone : verifyPhone,
            )}
          >
            <div className="text-base font-semibold text-zinc-900">
              {phase === "request" ? "Получить код" : "Введите код"}
            </div>
            <div className="mt-3 grid gap-3">
              <label className="grid gap-1">
                <div className="text-xs font-semibold text-zinc-600">Телефон</div>
                <input
                  className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
                  inputMode="tel"
                  placeholder="+996555123456"
                  {...phoneForm.register("phone")}
                />
                {phoneForm.formState.errors.phone ? (
                  <div className="text-xs font-medium text-rose-600">
                    {phoneForm.formState.errors.phone.message}
                  </div>
                ) : null}
              </label>

              {phase === "verify" ? (
                <label className="grid gap-1">
                  <div className="text-xs font-semibold text-zinc-600">Код</div>
                  <input
                    className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
                    inputMode="numeric"
                    placeholder="123456"
                    {...phoneForm.register("code")}
                  />
                </label>
              ) : null}

              <button
                type="submit"
                disabled={busy || !supabase}
                className="h-11 rounded-2xl bg-[var(--brand)] text-sm font-semibold text-white disabled:opacity-60"
              >
                {busy
                  ? "Подождите…"
                  : phase === "request"
                    ? "Отправить код"
                    : "Подтвердить"}
              </button>

              {phase === "verify" ? (
                <button
                  type="button"
                  className="h-11 rounded-2xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-900"
                  onClick={() => setPhase("request")}
                >
                  Изменить номер
                </button>
              ) : null}
            </div>
          </form>
        ) : (
          <form
            className="rounded-3xl bg-white p-4 shadow-sm ring-1 ring-zinc-200"
            onSubmit={emailForm.handleSubmit(
              phase === "request" ? requestEmail : verifyEmail,
            )}
          >
            <div className="text-base font-semibold text-zinc-900">
              {phase === "request" ? "Получить код" : "Введите код"}
            </div>
            <div className="mt-3 grid gap-3">
              <label className="grid gap-1">
                <div className="text-xs font-semibold text-zinc-600">Email</div>
                <input
                  className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
                  inputMode="email"
                  placeholder="name@example.com"
                  {...emailForm.register("email")}
                />
                {emailForm.formState.errors.email ? (
                  <div className="text-xs font-medium text-rose-600">
                    {emailForm.formState.errors.email.message}
                  </div>
                ) : null}
              </label>

              {phase === "verify" ? (
                <label className="grid gap-1">
                  <div className="text-xs font-semibold text-zinc-600">Код</div>
                  <input
                    className="h-11 w-full rounded-2xl border border-zinc-200 bg-white px-3 text-sm outline-none focus:border-[var(--brand)]"
                    inputMode="numeric"
                    placeholder="123456"
                    {...emailForm.register("code")}
                  />
                </label>
              ) : null}

              <button
                type="submit"
                disabled={busy || !supabase}
                className="h-11 rounded-2xl bg-[var(--brand)] text-sm font-semibold text-white disabled:opacity-60"
              >
                {busy
                  ? "Подождите…"
                  : phase === "request"
                    ? "Отправить"
                    : "Подтвердить"}
              </button>

              {phase === "verify" ? (
                <button
                  type="button"
                  className="h-11 rounded-2xl border border-zinc-200 bg-white text-sm font-semibold text-zinc-900"
                  onClick={() => setPhase("request")}
                >
                  Изменить email
                </button>
              ) : null}
            </div>
          </form>
        )}

        {message ? (
          <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-700">
            {message}
          </div>
        ) : null}

        <div className="text-center text-xs text-zinc-500 lg:text-left">
          Нажимая “Отправить код”, вы соглашаетесь с правилами сервиса.
        </div>
        </div>
      </div>
    </MobileFrame>
  );
}

