"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/** Banner photos uploaded in the admin portal (Page banners), by the first part of the page address */
const Ctx = createContext<Record<string, string>>({});

export function HeroImagesProvider({ value, children }: { value: Record<string, string>; children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

/** The uploaded banner for the page being viewed, or undefined to keep the built-in one */
export function useHeroImage(): string | undefined {
  const heroes = useContext(Ctx);
  const parts = (usePathname() || "").split("/").filter(Boolean);
  // addresses look like /en/blogs or /blogs: skip a leading language code
  const page = parts[0] && parts[0].length === 2 ? parts[1] : parts[0];
  return page ? heroes[page] : undefined;
}
