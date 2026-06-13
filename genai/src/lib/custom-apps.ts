import { useEffect, useState } from "react";
import * as Icons from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ModuleTone } from "./modules";

export interface CustomApp {
  id: string;
  title: string;
  subtitle: string;
  iconName: string;
  tone: ModuleTone;
  url?: string;
}

const STORAGE_KEY = "family-hub:custom-apps";

export const ICON_CHOICES = [
  "Heart", "Star", "Music", "Camera", "Book", "Map", "Plane", "Car",
  "Home", "Coffee", "Gamepad2", "Dumbbell", "Utensils", "ShoppingCart",
  "Gift", "PawPrint", "Sparkles", "Sun",
] as const;

export const TONE_CHOICES: ModuleTone[] = [
  "tile-1", "tile-2", "tile-3", "tile-4", "tile-5", "tile-6",
];

export const getIcon = (name: string): LucideIcon => {
  const Lib = Icons as unknown as Record<string, LucideIcon>;
  return Lib[name] ?? Icons.Box;
};

const read = (): CustomApp[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as CustomApp[]) : [];
  } catch {
    return [];
  }
};

const write = (apps: CustomApp[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(apps));
  window.dispatchEvent(new Event("custom-apps:changed"));
};

export const getCustomApp = (id: string) => read().find((a) => a.id === id);

export function useCustomApps() {
  const [apps, setApps] = useState<CustomApp[]>([]);

  useEffect(() => {
    setApps(read());
    const onChange = () => setApps(read());
    window.addEventListener("custom-apps:changed", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("custom-apps:changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const add = (app: Omit<CustomApp, "id">) => {
    const next = [...read(), { ...app, id: crypto.randomUUID() }];
    write(next);
  };

  const remove = (id: string) => write(read().filter((a) => a.id !== id));

  return { apps, add, remove };
}
