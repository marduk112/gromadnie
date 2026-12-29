"use client";

import { REBRANDED, SOURCE_URL } from "@/lib/brand";
import { useT } from "@/lib/i18n/client";
import brandPitch from "@/lib/i18n/messages/brandPitch";

/** The offer of this copy's source (AGPL §13). Ours, not upstream's. */
export function SourceLink({ className = "" }: { className?: string }) {
  const t = useT(brandPitch);
  if (!REBRANDED) return null;
  return (
    <a href={SOURCE_URL} className={`text-sm text-primary underline underline-offset-2 ${className}`}>
      {t.sourceCode}
    </a>
  );
}
