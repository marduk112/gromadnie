import { DocumentPending } from "@/components/DocumentPending";

/** A wrapper beside upstream's page, so that the page itself stays as they wrote it. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return <DocumentPending missing={["pl", "en"]}>{children}</DocumentPending>;
}
