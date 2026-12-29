import type { IllegalContentCategory } from "@/lib/api/contentReports";

const CATEGORY_PL: Record<IllegalContentCategory, string> = {
  threats: "Groźby lub przemoc",
  hate_speech: "Mowa nienawiści",
  child_sexual_material: "Materiały seksualne z udziałem dzieci",
  intimate_images: "Udostępnianie intymnych zdjęć bez zgody",
  fraud: "Oszustwo",
  other: "Inne treści niezgodne z prawem",
};

const pl = {
  routeLegend: "Czego dotyczy zgłoszenie?",
  routeRules: "Łamie zasady grupy",
  routeRulesHint: "Trafi do administratorów grupy.",
  routeRulesHintDm: "Trafi do administratorów Waszej wspólnej grupy.",
  routeIllegal: "Treści niezgodne z prawem",
  routeIllegalHint: "Trafi do Thety. Administratorzy grupy nie dowiedzą się o zgłoszeniu.",
  categoryLegend: "Jaki rodzaj treści niezgodnych z prawem?",
  category: (category: IllegalContentCategory) => CATEGORY_PL[category],
  more: "Napisz więcej (opcjonalnie)",
  moreRequired: "Napisz krótko, co jest niezgodne z prawem",
  thanks: "Dziękujemy za zgłoszenie",
  receipt: "Zespół Thety je sprawdzi. Administratorzy grupy nie dowiedzą się o nim.",
  already: "Masz już to zgłoszenie w Thecie. Zespół się nim zajmuje.",
  failed: "Zgłoszenie nie zostało wysłane. Spróbuj ponownie.",
  onlyIllegal: "Zgłoszenie trafi do Thety jako treść niezgodna z prawem. Administratorzy grupy nie dowiedzą się o nim.",
  dmReportedAdmins: "Masz już zgłoszenie tej osoby do administratorów grupy. Treści niezgodne z prawem nadal możesz zgłosić do Thety.",
  dmReportedStaff: "Masz już zgłoszenie tej osoby w Thecie. Nadal możesz zgłosić treści niezgodne z prawem.",
  dmReportedIllegal: "Masz już w Thecie zgłoszenie treści niezgodnych z prawem od tej osoby.",
  contentHeading: "Treści niezgodne z prawem w postach i komentarzach",
  contentIntro:
    "Posty i komentarze zgłoszone do Thety jako niezgodne z prawem. Każdy możesz ukryć, usunąć lub odrzucić zgłoszenie. Informację dostaje autor, a gdy Theta coś usuwa, także administratorzy grupy; nikt nie dowiaduje się, kto zgłosił. Zgłoszenie zostaje na liście także po usunięciu posta lub grupy.",
  noContentReports: "Nie ma jeszcze zgłoszeń treści niezgodnych z prawem",
  reportedPost: (reporter: string, group: string) => `Zgłaszający: ${reporter}. Post w grupie ${group}`,
  reportedComment: (reporter: string, group: string) => `Zgłaszający: ${reporter}. Komentarz w grupie ${group}`,
  openPost: "Otwórz post",
  openComment: "Otwórz komentarz",
  illegalLabel: (category: string) => `Treści niezgodne z prawem: ${category}`,
};

export default pl;
