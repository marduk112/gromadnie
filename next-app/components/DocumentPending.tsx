"use client";

import { useLocale, useT } from "@/lib/i18n/client";
import type { Locale } from "@/lib/i18n/core";
import m from "@/lib/i18n/messages/documentPending";

/**
 * Shows the document in the languages it is written in, and a short notice in the ones it is not,
 * so a page never mixes two languages.
 */
export function DocumentPending({ missing, children }: { missing: readonly Locale[]; children: React.ReactNode }) {
  const locale = useLocale();
  const t = useT(m);
  if (!missing.includes(locale)) return <>{children}</>;
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <section className="bg-surface rounded-card border border-border p-6">
        <h1 className="text-lg font-bold text-foreground">{t.title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
      </section>
    </div>
  );
}
