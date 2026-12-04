"use client";

import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { useAppShellInert } from "@/hooks/use-app-shell-inert";
import { cn } from "@/lib/utils";

/**
 * Voile de la modale interceptée. Le contenu reste une carte `AuthDialog`.
 * Le voile couvre tout le viewport, header compris. Sur mobile, la carte est
 * plein écran.
 */
export function AuthModal({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [visible, setVisible] = useState(false);

  useAppShellInert(true);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 z-60 flex items-center justify-center bg-white transition-opacity duration-200 ease-out motion-reduce:transition-none lg:bg-black-40 lg:p-6 lg:backdrop-blur-sm",
        visible ? "opacity-100" : "opacity-0",
      )}
    >
      <button
        type="button"
        aria-hidden="true"
        tabIndex={-1}
        onMouseDown={(event) => event.preventDefault()}
        onClick={() => router.back()}
        className="absolute inset-0 hidden cursor-pointer bg-transparent lg:block"
      />
      <div
        className={cn(
          "relative z-10 flex w-full justify-center transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none",
          visible
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-2 scale-[0.98] opacity-0",
        )}
      >
        {children}
      </div>
    </div>
  );
}
