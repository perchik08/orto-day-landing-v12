import type { ReactNode } from "react";

export function SubtleGradientBg({ children }: { children: ReactNode }) {
  return (
    <div className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -left-1/4 top-0 h-[500px] w-[500px] animate-pulse rounded-full bg-blue-600/10 blur-[100px]" />
        <div
          className="absolute -right-1/4 bottom-0 h-[400px] w-[400px] rounded-full bg-teal-500/10 blur-[100px]"
          style={{ animation: "pulse 6s ease-in-out infinite reverse" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
