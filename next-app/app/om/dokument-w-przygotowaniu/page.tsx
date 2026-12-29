import type { Metadata } from "next";
import { DocumentPending } from "@/components/DocumentPending";
import { LOCALES } from "@/lib/i18n/core";
import m from "@/lib/i18n/messages/documentPending";

/** The fork: shown at the addresses of upstream's legal documents (next.config.ts) until ours exist. */
export const metadata: Metadata = { title: m.pl.title, description: m.pl.body };

export default function Page() {
  return <DocumentPending missing={LOCALES}>{null}</DocumentPending>;
}
