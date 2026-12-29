const pl = {
  title: "Zaproś osoby",
  why: "Grupa rusza, gdy dołączą pierwsze 3–5 osób.",
  share: "Udostępnij link",
  linkLabel: "Link do grupy",
  copy: "Kopiuj",
  copied: "Skopiowano!",
  copyFailed: "Nie udało się skopiować. Zaznacz tekst i skopiuj go samodzielnie.",
  fetchingLink: "Pobieranie linku…",
  linkFailed: "Nie udało się pobrać linku.",
  retry: "Spróbuj ponownie",
  noLink: "Grupa nie ma teraz linku z zaproszeniem.",
  makeLink: "Utwórz link",
  textLabel: "Wiadomość do wysłania razem z linkiem",
  draft: (group: string, url: string, name: string) =>
    `Cześć wszystkim!\n\nMoże wyrwiemy nasze dane i nasze społeczności ze szponów wielkich firm technologicznych? Grupa „${group}” jest już w Theta, nowym duńskim serwisie społecznościowym.\n\nTheta działa niekomercyjnie i tworzy ją spółdzielnia Os & Data. Jest hostowana w DTU Computerome w Danii, finansowana przez duńskie fundacje i demokratycznie należy do duńskich organizacji społeczeństwa obywatelskiego.\n\nW Theta możemy tworzyć grupy i wydarzenia oraz rozmawiać ze sobą, tak jak na Facebooku, Messengerze, WhatsAppie czy Signalu. Dzięki temu możemy zabrać ze sobą wszystkich.\n\nDołącz tutaj: ${url}\n\n${name}`.trimEnd(),
  qr: "Pokaż kod QR",
  tipsTitle: "Jak ściągnąć ludzi",
  tip1Title: "Udostępnij tam, gdzie już jesteście",
  tip1: "Wklej link na grupie na Messengerze, WhatsAppie lub w grupowym SMS-ie, z których już korzystacie. Wtedy wszyscy zobaczą go naraz.",
  tip2Title: "Dodaj kilka słów od siebie",
  tip2: "Napisz krótko, skąd pomysł na tę grupę. Powitanie od Ciebie działa lepiej niż sam link.",
  tip3Title: "Zacznij od jednej osoby",
  tip3: "Wyślij link najpierw komuś, o kim wiesz, że się zgodzi. Wtedy następni będą mieli kogo spotkać.",
  goToGroup: "Przejdź do grupy",
  onlyAdmins: "Tylko administratorzy grupy mogą udostępniać stąd jej link.",

  cardBody: "Grupa rusza, gdy dołączą pierwsze 3–5 osób. Udostępnij im link do grupy.",
  cardHide: "Ukryj",
};

export default pl;
