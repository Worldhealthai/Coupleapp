import {
  Palette,
  Utensils,
  Mountain,
  Dices,
  Wine,
  Flower2,
  Disc3,
  Plane,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

/** Category → icon map shared by the Plans grid and the activity detail sheet. */
export const CATEGORY_ICON: Record<string, LucideIcon> = {
  "Date Night": Palette,
  Foodie: Utensils,
  Outdoors: Mountain,
  "Game Night": Dices,
  "Night Out": Wine,
  Wellness: Flower2,
  Culture: Disc3,
  Travel: Plane,
};

export const categoryIcon = (category: string): LucideIcon =>
  CATEGORY_ICON[category] ?? Sparkles;
