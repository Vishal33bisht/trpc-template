import { cn } from "~/lib/utils";

export type ThemeMeta = {
  slug: string;
  name: string;
  category: string;
  emoji: string;
  primary: string;
  accent: string;
  gradient: string;
};

export const THEME_META: Record<string, ThemeMeta> = {
  hogwarts: {
    slug: "hogwarts",
    name: "Hogwarts",
    category: "movie",
    emoji: "🧙",
    primary: "#740001",
    accent: "#d3a625",
    gradient: "from-red-950 via-red-800 to-yellow-600",
  },
  "cyberpunk-2077": {
    slug: "cyberpunk-2077",
    name: "Cyberpunk 2077",
    category: "game",
    emoji: "🎮",
    primary: "#fcee09",
    accent: "#00f0ff",
    gradient: "from-yellow-300 via-zinc-950 to-cyan-400",
  },
  "tokyo-nights": {
    slug: "tokyo-nights",
    name: "Tokyo Nights",
    category: "anime",
    emoji: "🌸",
    primary: "#ff007f",
    accent: "#7aa2f7",
    gradient: "from-pink-500 via-violet-600 to-blue-400",
  },
  "arch-linux": {
    slug: "arch-linux",
    name: "Arch Linux",
    category: "os",
    emoji: "💻",
    primary: "#1793d1",
    accent: "#7dd3fc",
    gradient: "from-sky-500 via-blue-700 to-slate-950",
  },
  matrix: {
    slug: "matrix",
    name: "Matrix",
    category: "tech",
    emoji: "💻",
    primary: "#00ff00",
    accent: "#0f5132",
    gradient: "from-green-400 via-emerald-900 to-black",
  },
  "silicon-valley": {
    slug: "silicon-valley",
    name: "Silicon Valley",
    category: "startup",
    emoji: "🚀",
    primary: "#4F46E5",
    accent: "#06b6d4",
    gradient: "from-indigo-600 via-sky-500 to-cyan-400",
  },
  "indie-dev": {
    slug: "indie-dev",
    name: "Indie Dev",
    category: "community",
    emoji: "🎨",
    primary: "#ff6b35",
    accent: "#f582ae",
    gradient: "from-orange-500 via-rose-400 to-pink-400",
  },
  "neon-arcade": {
    slug: "neon-arcade",
    name: "Neon Arcade",
    category: "game",
    emoji: "🕹️",
    primary: "#ff00ff",
    accent: "#00ffff",
    gradient: "from-fuchsia-500 via-purple-700 to-cyan-300",
  },
};

export const CATEGORY_LABELS: Record<string, { emoji: string; label: string }> = {
  movie: { emoji: "🎬", label: "Movie" },
  anime: { emoji: "🌸", label: "Anime" },
  game: { emoji: "🎮", label: "Game" },
  startup: { emoji: "🚀", label: "Startup" },
  tech: { emoji: "💻", label: "Tech" },
  os: { emoji: "💻", label: "OS" },
  event: { emoji: "🎉", label: "Event" },
  community: { emoji: "👥", label: "Community" },
};

interface ThemeBadgeProps {
  theme: string;
  category?: string;
  className?: string;
  showEmoji?: boolean;
  showCategory?: boolean;
}

export function getThemeSlug(theme?: string | null): string {
  if (!theme) return "silicon-valley";
  const slug = theme.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return THEME_META[slug] ? slug : "silicon-valley";
}

export function getThemeMeta(theme?: string | null): ThemeMeta {
  return THEME_META[getThemeSlug(theme)]!;
}

export function getThemeFromIndex(index: number): ThemeMeta {
  const themes = Object.values(THEME_META);
  return themes[index % themes.length]!;
}

export function getCategoryTheme(category?: string | null): ThemeMeta {
  const found = Object.values(THEME_META).find((theme) => theme.category === category);
  return found || THEME_META["silicon-valley"]!;
}

export function ThemeBadge({
  theme,
  category,
  className,
  showEmoji = true,
  showCategory = false,
}: ThemeBadgeProps) {
  const meta = getThemeMeta(theme);
  const categoryData = category ? CATEGORY_LABELS[category] : null;
  const displayEmoji = showEmoji ? categoryData?.emoji || meta.emoji : null;
  const displayName = showCategory && categoryData ? categoryData.label : meta.name;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur",
        className
      )}
      style={{
        color: meta.primary,
        borderColor: `${meta.primary}55`,
        background: `linear-gradient(135deg, ${meta.primary}18, ${meta.accent}18)`,
        boxShadow: `0 0 18px ${meta.primary}1f`,
      }}
    >
      {displayEmoji && <span className="text-sm leading-none">{displayEmoji}</span>}
      <span>{displayName}</span>
    </span>
  );
}
