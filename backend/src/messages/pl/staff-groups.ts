const pl = {
  bell: (group: string, reason: string) => `Theta: grupa ${group} została usunięta. Powód: ${reason}`,
  reporterBell: (group: string) => `Zespół Theta rozpatrzył Twoje zgłoszenie grupy ${group}. Grupa została usunięta.`,
  mailSubject: (group: string) => `Theta: grupa ${group} została usunięta`,
  mailHeading: "Grupa została usunięta",
  mailBody: (group: string) =>
    `Zespół Theta usunął grupę ${group}, w której masz rolę administratora lub moderatora. ` +
    "Razem z nią usunięte zostały jej posty, komentarze, lista członków i dokumenty.",
  mailReason: (reason: string) => `Powód: ${reason}`,
  mailReply: "Jeśli to pomyłka, odpowiedz na ten e-mail.",
};

export default pl;
