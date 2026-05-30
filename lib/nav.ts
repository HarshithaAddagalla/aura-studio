import type { ComponentType, SVGProps } from "react";
import {
  LibraryIcon,
  PresetsIcon,
  SettingsIcon,
  SoundsIcon,
  StudioIcon,
} from "@/components/ui/icons";

export interface NavItem {
  label: string;
  href: string;
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  description: string;
}

export const navItems: NavItem[] = [
  {
    label: "Studio",
    href: "/studio/new",
    icon: StudioIcon,
    description: "Compose & direct your reel",
  },
  {
    label: "Library",
    href: "/library",
    icon: LibraryIcon,
    description: "Your projects & media",
  },
  {
    label: "Presets",
    href: "/presets",
    icon: PresetsIcon,
    description: "Cinematic aesthetic systems",
  },
  {
    label: "Sounds",
    href: "/sounds",
    icon: SoundsIcon,
    description: "Music, SFX & ambience",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: SettingsIcon,
    description: "Account & preferences",
  },
];
