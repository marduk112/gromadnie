import { Linking } from "react-native";

import { REBRANDED, SOURCE_URL } from "../../../next-app/lib/brand";
import brandPitch from "../../../next-app/lib/i18n/messages/brandPitch";
import { useT } from "../i18n";
import { TextButton } from "./TextButton";

/** The offer of this copy's source (AGPL §13), as the web's components/SourceLink.tsx. Ours, not upstream's. */
export function SourceLink() {
  const t = useT(brandPitch);
  if (!REBRANDED) return null;
  return <TextButton label={t.sourceCode} role="link" onPress={() => void Linking.openURL(SOURCE_URL).catch(() => {})} hitSlop={12} style={{ alignSelf: "center" }} />;
}
