import {
  ArrowLeft,
  Check,
  Heart,
  Menu,
  Moon,
  Search,
  Star,
  Sun,
  X,
} from "lucide-react";

export function SearchIcon() {
  return <Search aria-hidden="true" />;
}

export function HeartIcon({ filled = false }) {
  return (
    <Heart
      aria-hidden="true"
      fill={filled ? "currentColor" : "none"}
      className={filled ? "icon-filled" : undefined}
    />
  );
}

export function StarIcon() {
  return <Star aria-hidden="true" />;
}

export function ArrowLeftIcon() {
  return <ArrowLeft aria-hidden="true" />;
}

export function CheckIcon() {
  return <Check aria-hidden="true" />;
}

export function SunIcon() {
  return <Sun aria-hidden="true" />;
}

export function MoonIcon() {
  return <Moon aria-hidden="true" />;
}

export function MenuIcon({ isOpen = false }) {
  const Icon = isOpen ? X : Menu;
  return <Icon aria-hidden="true" />;
}
