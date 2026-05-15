"use client";

import { BottomNav } from "./BottomNav";
import { DesktopSidebar } from "./DesktopSidebar";
import { MobileFrame } from "./MobileFrame";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <MobileFrame className="flex flex-col lg:flex-row lg:items-stretch">
      <DesktopSidebar />
      <div className="flex min-h-dvh min-w-0 flex-1 flex-col">
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        <BottomNav />
      </div>
    </MobileFrame>
  );
}

