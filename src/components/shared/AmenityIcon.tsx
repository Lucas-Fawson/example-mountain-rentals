import {
  Flame,
  Waves,
  Mountain,
  Dog,
  Gamepad2,
  TreePine,
  Utensils,
  Snowflake,
  Home,
  Sparkles,
  Moon,
  Flame as Campfire,
  type LucideIcon,
} from "lucide-react";
import type { Amenity } from "@/lib/data";

const iconMap: Record<Amenity["icon"], LucideIcon> = {
  Flame,
  Waves,
  Mountain,
  Dog,
  Gamepad2,
  TreePine,
  Utensils,
  Campfire,
  Snowflake,
  HomeIcon: Home,
  Sparkles,
  Moon,
};

export function AmenityIcon({
  name,
  className,
}: {
  name: Amenity["icon"];
  className?: string;
}) {
  const Icon = iconMap[name];
  return <Icon className={className} strokeWidth={1.5} />;
}
