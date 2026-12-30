const pl = {
  via: (app: string) => `przez ${app}`,
  viaTitle: (app: string) => `Napisane przez aplikację ${app}`,
  postedByApp: (app: string) => `Autor tego posta: aplikacja ${app}`,
  commentedByApp: (app: string) => `Autor tego komentarza: aplikacja ${app}`,
  cardLabel: (app: string) => `Karta z aplikacji ${app}`,
  sending: "Wysyłanie …",
  done: "Gotowe",
  failed: "Nie udało się. Spróbuj ponownie.",
  unavailable: (app: string) => `Brak odpowiedzi od aplikacji ${app}. Spróbuj ponownie.`,
  dismiss: "Zamknij komunikat",
};

export default pl;
