import { DocumentPending } from "@/components/DocumentPending";
import { REBRANDED } from "@/lib/brand";
import { LOCALES } from "@/lib/i18n/core";

/**
 * A wrapper beside upstream's page, so that the page itself stays as they wrote it. It describes
 * their service, so under another name it is pending in every language.
 */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocumentPending missing={REBRANDED ? LOCALES : ["pl", "en"]}>{children}</DocumentPending>;
}
