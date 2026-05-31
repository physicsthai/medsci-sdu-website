import { Facebook, Music2, Youtube, Link2 } from "lucide-react";
import type { Platform } from "@/lib/types";

const META: Record<
  Platform,
  { label: string; color: string; Icon: typeof Youtube }
> = {
  tiktok: { label: "TikTok", color: "#25F4EE", Icon: Music2 },
  youtube: { label: "YouTube", color: "#FF0000", Icon: Youtube },
  facebook: { label: "Facebook", color: "#1877F2", Icon: Facebook },
  unknown: { label: "ไม่ทราบแพลตฟอร์ม", color: "#94a3b8", Icon: Link2 },
};

export function detectPlatformClient(url: string): Platform {
  let host: string;
  try {
    host = new URL(url).hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "unknown";
  }
  if (host.endsWith("tiktok.com")) return "tiktok";
  if (host.endsWith("youtube.com") || host === "youtu.be") return "youtube";
  if (host.endsWith("facebook.com") || host === "fb.watch") return "facebook";
  return "unknown";
}

export function PlatformIcon({
  platform,
  withLabel = true,
}: {
  platform: Platform;
  withLabel?: boolean;
}) {
  const { label, color, Icon } = META[platform];
  return (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium">
      <Icon className="size-4" style={{ color }} />
      {withLabel && <span style={{ color }}>{label}</span>}
    </span>
  );
}
