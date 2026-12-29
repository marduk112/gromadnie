const DAYS_PL = ["Pon", "Wt", "Śr", "Czw", "Pt", "Sob", "Niedz"];

const DAYS_SHORT_PL = ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"];

/** The month after a day number is in the genitive: "5 maja". */
const MONTH_GENITIVE_PL: Record<string, string> = {
  styczeń: "stycznia",
  luty: "lutego",
  marzec: "marca",
  kwiecień: "kwietnia",
  maj: "maja",
  czerwiec: "czerwca",
  lipiec: "lipca",
  sierpień: "sierpnia",
  wrzesień: "września",
  październik: "października",
  listopad: "listopada",
  grudzień: "grudnia",
};

const pl = {
  addToCalendar: "Dodaj do kalendarza",
  previousMonth: "Poprzedni miesiąc",
  nextMonth: "Następny miesiąc",
  today: "Dzisiaj",
  dayNames: () => DAYS_PL,
  dayNamesShort: () => DAYS_SHORT_PL,
  more: (n: number) => `+${n} więcej`,
  loadingEvents: "Wczytywanie wydarzeń...",
  dayAndMonth: (day: number, month: string) => `${day} ${MONTH_GENITIVE_PL[month.toLowerCase()] ?? month}`,
  noEventsThisDay: "Brak wydarzeń tego dnia.",
  public: "Publiczne",
};

export default pl;
