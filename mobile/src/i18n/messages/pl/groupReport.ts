import type { components } from "@theta/api-client";

type GroupReportReason = components["schemas"]["GroupReportReason"];

const REASON_PL: Record<GroupReportReason, string> = {
  spam: "Spam lub oszustwo",
  hateful: "Treści nienawistne lub niezgodne z prawem",
  impersonation: "Podszywanie się pod kogoś innego",
  other: "Coś innego",
};

const pl = {
  reportGroup: "Zgłoś grupę",
  shareGroup: "Udostępnij grupę",
  moreFor: (group: string) => `Więcej opcji dla grupy ${group}`,
  intro: "Zgłoszenie trafi do zespołu Thety. Administratorzy grupy nie dowiedzą się o nim.",
  why: "Dlaczego zgłaszasz tę grupę?",
  reason: (reason: GroupReportReason) => REASON_PL[reason],
  more: "Napisz więcej (opcjonalnie)",
  send: "Wyślij zgłoszenie",
  sending: "Wysyłanie…",
  failed: "Zgłoszenie nie zostało wysłane. Spróbuj ponownie.",
  already: "Masz już zgłoszenie tej grupy. Zespół Thety się nim zajmuje.",
  thanks: "Dziękujemy za zgłoszenie",
  receipt: "Zespół Thety je sprawdzi. Gdy zostanie rozpatrzone, dostaniesz powiadomienie.",
};

export default pl;
