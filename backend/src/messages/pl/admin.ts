const pl = {
  siteAdminsOnly: "Dostęp do tego mają tylko administratorzy platformy.",
  linearNotConfigured: "Linear nie jest skonfigurowany w tym środowisku.",
  transcriptionNotConfigured: "Transkrypcja nie jest skonfigurowana w tym środowisku.",
  voiceMemoUnreadable: "Nie udało się pobrać wiadomości głosowej z magazynu plików.",
  voiceMemoTooLong: "Wiadomość głosowa jest zbyt długa na automatyczną transkrypcję.",
  unknownExperiment: (known: string) => `Nieznany eksperyment. Znane: ${known}.`,
  reviewAccountCannotInvite: "Konto do weryfikacji aplikacji nie może zapraszać. Najpierw wyłącz opcję App review account.",
  fixReplySubject: "Naprawiliśmy to, o czym do nas piszesz",
  fixReplyBody:
    "Dziękujemy za zgłoszenie. Opisany przez Ciebie problem w Theta jest już naprawiony.\n\n" +
    "Napisz znowu, jeśli trafisz na coś jeszcze.",
  linearIssueNotFound: "W Linear nie ma zadania o tym numerze.",
  linearIssueAlreadyLinked: "Ta opinia jest już powiązana z innym zadaniem w Linear.",
  verificationCprNotConfigured:
    "Weryfikacja CPR nie jest skonfigurowana w tym środowisku. Zamiast tego przyznaj weryfikację z notatką.",
  verificationCprInvalid: "To nie wygląda na numer CPR. Wpisz dziesięć cyfr, z myślnikiem lub bez.",
  verificationNoteRequired: "Napisz notatkę, gdy nie ma numeru CPR.",
  verificationUnderage: "Według numeru CPR ta osoba ma mniej niż 18 lat. Theta jest tylko dla dorosłych.",
  verificationConfirmAdult: "Potwierdź, że masz dowód na to, że ta osoba ma ukończone 18 lat.",
  mitidNothingToRelease: "To konto nie ma MitID do zwolnienia.",
  mitidReleaseBanned: "Ten MitID jest zablokowany, ponieważ Theta zawiesiła lub usunęła tę osobę. Nie można go zwolnić.",
  verificationNoteHasCpr: "Notatka nie może zawierać numeru CPR. Wpisz numer w polu CPR, gdzie nie jest przechowywany.",
  verificationAlreadyGranted: "Weryfikacja przez Theta jest już przyznana tej osobie.",
  verificationCprTaken: (who: string) => `Ten numer CPR posłużył już do weryfikacji konta: ${who}.`,
  verificationNoDate: "Nie ustawiono daty obowiązkowej weryfikacji.",
  verificationAlreadyAnnounced: "E-mail z ogłoszeniem dla tej daty został już wysłany.",
  staffCannotSuspendSiteAdmin: "Nie można zawiesić administratora platformy. Najpierw odbierz tej osobie uprawnienia administratora.",
  staffCannotSuspendSelf: "Nie możesz zawiesić własnego konta.",
  staffCannotDeleteSiteAdmin: "Konta administratora platformy nie można usunąć z tego miejsca. Najpierw odbierz tej osobie uprawnienia administratora.",
  staffCannotDeleteSelf: "Własne konto usuwa się w Ustawieniach.",
  staffSoleGroupAdmin: (names: string) =>
    `Ta osoba ma jako jedyna uprawnienia administratora w: ${names}. Przed usunięciem konta nadaj je komuś innemu.`,
  verificationCprBanned: "Osoba z tym numerem CPR ma zakaz korzystania z Theta.",
};

export default pl;
