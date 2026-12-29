import type { GroupReportReason } from "@/lib/api/groupReports";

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
  messagesHeading: "Wiadomości",
  groupsHeading: "Grupy",
  groupsIntro: "Grupy zgłoszone do zespołu Thety. Administratorzy grup nie są o tym informowani.",
  noGroupReports: "Nie ma jeszcze zgłoszonych grup",
  reported: (reporter: string, group: string) => `Zgłaszający: ${reporter}, grupa: ${group}`,
  deletedGroup: "usunięta grupa",
};

export default pl;
