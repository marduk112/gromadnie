import { plural } from "../../pl";
import type { ReportedContentFilter, AdminContentReport } from "@/lib/api/contentReports";

type ContentState = AdminContentReport["contentState"];

type Closed = "hidden" | "deleted" | "dismissed";

const pl = {
  hide: "Ukryj",
  delete: "Usuń",
  dismiss: "Oddal",
  unhide: "Pokaż ponownie",
  hideTitle: "Ukryj jako Theta",
  deleteTitle: "Usuń jako Theta",
  dismissTitle: "Oddal zgłoszenie",
  unhideTitle: "Pokaż ponownie",
  hideHint:
    "Treść nadal widzi tylko autor. Administratorzy grupy nie mogą jej przywrócić. Informację dostają autor, administratorzy grupy i zgłaszający.",
  deleteHint:
    "Treść zostaje usunięta dla wszystkich. Theta zachowuje poniższą kopię. Informację dostają autor, administratorzy grupy i zgłaszający.",
  dismissHint: "Treść zostaje. Zgłaszający dostają informację, że Theta jej nie usuwa.",
  unhideHint: "Treść znów jest widoczna w grupie. Nikt nie dostaje powiadomienia.",
  noteLabel: "Notatka (opcjonalnie)",
  noteHint: "Notatkę dostają autor oraz administratorzy i moderatorzy grupy. Zgłaszający jej nie dostają.",
  noteHintDismiss: "Notatka wewnętrzna: widzi ją tylko zespół Theta. Nie jest do nikogo wysyłana.",
  replyLabel: "Odpowiedź dla zgłaszającego (opcjonalnie)",
  replyHint: "Zostanie wysłana w powiadomieniu. Jeśli zgłoszeń było kilka, odpowiedź dostają wszyscy zgłaszający.",
  replyShown: (reply: string) => `Odpowiedź dla zgłaszającego: ${reply}`,
  failed: "Nie udało się. Spróbuj ponownie.",
  hideFor: (what: string) => `Ukryj ${what}`,
  deleteFor: (what: string) => `Usuń ${what}`,
  dismissFor: (what: string) => `Oddal zgłoszenie (${what})`,
  unhideFor: (what: string) => `Pokaż ponownie ${what}`,
  thePost: "post",
  theComment: "komentarz",
  author: (name: string) => `Autor: ${name}`,
  anonymousAuthor: "Opublikowano anonimowo",
  reported: "Zgłoszona treść",
  noCopy: "Brak kopii: treść zniknęła, zanim Theta zaczęła zachowywać kopie.",
  state: (state: ContentState) =>
    ({
      visible: "Widoczne w grupie",
      hidden: "Ukryte przez grupę",
      staffHidden: "Ukryte przez Theta",
      deleted: "Usunięte",
      gone: "Zniknęło razem z grupą",
    })[state],
  closed: (closed: Closed) => ({ hidden: "Ukryte przez Theta", deleted: "Usunięte przez Theta", dismissed: "Oddalone" })[closed],
  noteShown: (note: string) => `Notatka: ${note}`,
  filterLabel: "Pokaż zgłoszenia",
  filter: (filter: ReportedContentFilter) =>
    ({ open: "Otwarte", hidden: "Ukryte", deleted: "Usunięte", dismissed: "Oddalone", all: "Wszystkie" })[filter],
  empty: (filter: ReportedContentFilter) =>
    ({
      open: "Brak otwartych zgłoszeń",
      hidden: "Brak ukrytych treści",
      deleted: "Brak usuniętych treści",
      dismissed: "Brak oddalonych zgłoszeń",
      all: "Nie ma jeszcze zgłoszeń nielegalnych treści",
    })[filter],
  postIn: (group: string) => `Post w grupie ${group}`,
  commentIn: (group: string) => `Komentarz w grupie ${group}`,
  reportCount: (n: number) => plural(n, "zgłoszenie", "zgłoszenia", "zgłoszeń"),
  reportBy: (name: string, category: string) => `${name}: ${category}`,
  showMore: "Pokaż więcej",
  showLess: "Pokaż mniej",
  pictureDescription: (n: number) => `Obraz ${n}:`,
  videoDescription: (n: number) => `Film ${n}:`,
};

export default pl;
