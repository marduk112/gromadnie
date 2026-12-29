const pl = {
  title: "Weryfikacja",
  verified: "Tożsamość zweryfikowana",
  verifiedIntro: "Twoja tożsamość została potwierdzona przez MitID.",
  continue: "Dalej",
  cprAlreadyBound:
    "Twój MitID jest już powiązany z innym kontem w Theta. Zaloguj się na tamto konto. Jeśli trzeba go przenieść, napisz na support@theta.dk.",
  notConfirmed: "Nie udało się potwierdzić odpowiedzi z MitID. Spróbuj ponownie.",
  signInFirst: "Aby zweryfikować tożsamość, zaloguj się.",
  rateLimited: "Zbyt wiele prób. Odczekaj chwilę i spróbuj ponownie.",
  aborted: "Weryfikacja została anulowana.",
  mitidUnavailable: "Nie udało się wczytać MitID. Odczekaj chwilę i spróbuj ponownie.",
  noStorage: (host: string) =>
    `Twoja przeglądarka blokuje dane potrzebne do logowania przez MitID. Zezwól w ustawieniach przeglądarki na pliki cookie i dane witryny dla ${host} albo użyj innej przeglądarki i spróbuj ponownie.`,
  unexpected: "Wystąpił nieoczekiwany błąd. Spróbuj ponownie lub skontaktuj się z pomocą.",
  failed: "Weryfikacja nie powiodła się",
  tryAgain: "Spróbuj ponownie",
  abort: "Anuluj",
  redirecting: "Przekierowanie do MitID…",
};

export default pl;
