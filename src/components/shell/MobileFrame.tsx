import { cn } from "@/lib/utils";

export function MobileFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className="min-h-dvh w-full bg-zinc-100">
      <div
        className={cn(
          "mx-auto flex min-h-dvh w-full max-w-[100rem] bg-zinc-50 shadow-sm lg:min-h-dvh lg:shadow-md",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

