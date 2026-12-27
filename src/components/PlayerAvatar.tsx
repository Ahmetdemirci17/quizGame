import { cn } from "@/lib/utils";

interface PlayerAvatarProps {
  name: string;
  photoPath?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const AVATAR_PALETTE = [
  "bg-[#0071E3]/14 text-[#0071E3] dark:bg-[#0A84FF]/20 dark:text-[#64B5FF]",
  "bg-[#1C7D36]/14 text-[#1C7D36] dark:bg-[#30D158]/20 dark:text-[#6EE792]",
  "bg-[#AF52DE]/14 text-[#8944AB] dark:bg-[#BF5AF2]/20 dark:text-[#DA8FFF]",
  "bg-[#FF9500]/15 text-[#B25E00] dark:bg-[#FF9F0A]/20 dark:text-[#FFB340]",
  "bg-[#FF2D55]/14 text-[#C91D42] dark:bg-[#FF375F]/20 dark:text-[#FF7597]",
  "bg-[#5856D6]/14 text-[#4341B5] dark:bg-[#5E5CE6]/20 dark:text-[#9D9BFF]",
  "bg-[#32ADE6]/15 text-[#0E7490] dark:bg-[#64D2FF]/20 dark:text-[#7ADFFF]",
] as const;

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return Array.from(parts[0]).slice(0, 2).join("").toUpperCase();
  const first = Array.from(parts[0])[0] ?? "";
  const last = Array.from(parts[parts.length - 1])[0] ?? "";
  return (first + last).toUpperCase();
}

function getToneClass(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return AVATAR_PALETTE[hash % AVATAR_PALETTE.length];
}

const SIZE_CLASSES: Record<NonNullable<PlayerAvatarProps["size"]>, { box: string; px: number }> = {
  sm: { box: "h-7 w-7 text-[11px]", px: 28 },
  md: { box: "h-8.5 w-8.5 text-xs", px: 34 },
  lg: { box: "h-12 w-12 text-sm", px: 48 },
};

/**
 * Displays a verified local footballer portrait when available, or a calm
 * Apple-styled monogram avatar for portrait-less career legends.
 */
export function PlayerAvatar({
  name,
  photoPath,
  size = "md",
  className,
}: PlayerAvatarProps) {
  const { box, px } = SIZE_CLASSES[size];

  if (photoPath) {
    return (
      <img
        src={photoPath}
        alt=""
        width={px}
        height={px}
        className={cn(
          "shrink-0 rounded-full object-cover object-top bg-surface-well",
          box,
          className,
        )}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-display font-bold tracking-tight select-none",
        box,
        getToneClass(name),
        className,
      )}
    >
      {getInitials(name)}
    </div>
  );
}
