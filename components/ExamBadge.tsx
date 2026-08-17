import Image from "next/image";
import { hexToRgba } from "@/lib/utils";
import type { BodyRow } from "@/lib/supabase/types";

const sizes = {
  sm: { box: 24, text: "text-xs", ring: 2 },
  md: { box: 36, text: "text-sm", ring: 2 },
  lg: { box: 56, text: "text-base", ring: 3 },
} as const;

/**
 * Circular exam/body avatar — logo when available, colored initials
 * fallback otherwise — with a ring/tint in the body's brand color. Used
 * anywhere an exam is referenced in a list (feeds, search, popular grid,
 * category pages) per the redesign's exam-recognition requirement.
 */
export function ExamBadge({
  body,
  size = "md",
  className,
}: {
  body: Pick<BodyRow, "logo_url" | "color" | "short_name"> | null | undefined;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const { box, ring } = sizes[size];
  const color = body?.color || "#2A6F77";
  const initials = (body?.short_name || "?").slice(0, 2).toUpperCase();

  return (
    <span
      className={className}
      style={{
        width: box,
        height: box,
        borderRadius: "9999px",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        boxShadow: `0 0 0 ${ring}px ${hexToRgba(color, 0.35)}`,
        backgroundColor: hexToRgba(color, 0.12),
        overflow: "hidden",
      }}
    >
      {body?.logo_url ? (
        <Image
          src={body.logo_url}
          alt={body.short_name}
          width={box}
          height={box}
          className="h-full w-full object-cover"
        />
      ) : (
        <span className={`font-heading font-bold ${sizes[size].text}`} style={{ color }}>
          {initials}
        </span>
      )}
    </span>
  );
}
