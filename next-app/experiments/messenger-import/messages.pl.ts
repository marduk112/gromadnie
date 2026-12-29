import { plural, pluralWord } from "../../lib/i18n/pl";

const pl = {
  title: (group: string) => `Import z Messengera · Administracja · ${group}`,
  heading: "Import z Messengera",
  notAvailable: "Import z Messengera nie jest włączony dla tej grupy.",
  onlyAdmins: "Tylko administratorzy grupy mogą importować czat z Messengera.",
  intro:
    "Przenieś czat grupowy z Facebook Messengera do czatu tej grupy. Pliki są odczytywane tutaj, w Twojej przeglądarce — do Thety trafia tylko wybrana przez Ciebie rozmowa.",
  howToExport:
    "Jak pobrać czat: na Facebooku w sekcji Ustawienia → Pobierz swoje informacje wybierz Wiadomości i format JSON.",
  createChat: "Utwórz czat grupowy",
  chatTitle: "Czat grupowy",
  chatIntro: "Własna rozmowa grupy, w której uczestniczą wszyscy członkowie. Dopóki nikt w niej nie napisał, możesz przenieść do niej czat grupowy z Messengera.",
  openChat: "Otwórz czat grupowy",
  pickFiles: "Wybierz pliki zip",
  pickedFiles: (names: string[]) => (names.length === 1 ? names[0] : `${plural(names.length, "plik", "pliki", "plików")}: ${names.join(", ")}`),
  pickFilesHint: "Wybierz wszystkie części eksportu naraz — zdjęcia mogą być w innej części niż wiadomości.",
  reading: "Odczytywanie plików…",
  readingThreads: (n: number, total: number) => `Odczytywanie rozmów… ${n} z ${total}`,
  unreadableZip: (name: string) => `Nie udało się odczytać pliku jako zip: ${name}`,
  htmlOnly: "Eksport jest w formacie HTML. Pobierz go ponownie i wybierz format JSON.",
  duplicatePart: (first: string, again: string) => `Plik ${again} to ta sama część co ${first}. Czy któraś z pozostałych części nie została jeszcze pobrana?`,
  noThreads: "W wybranych plikach nie ma żadnych rozmów z Messengera.",
  searchThreads: "Szukaj rozmowy lub osoby",
  people: (n: number) => plural(n, "osoba", "osoby", "osób"),
  aboutMessages: (n: number) => `ok. ${n.toLocaleString("pl-PL")} ${pluralWord(n, "wiadomość", "wiadomości", "wiadomości")}`,
  choose: (title: string) => `Wybierz: ${title}`,
  back: "Wstecz",
  loadingThread: "Odczytywanie rozmowy…",
  messageCount: (n: number) => `${n.toLocaleString("pl-PL")} ${pluralWord(n, "wiadomość", "wiadomości", "wiadomości")}`,
  range: (from: string, to: string) => `${from} – ${to}`,
  kindImage: "Zdjęcia i GIF-y",
  kindVideo: "Filmy",
  kindAudio: "Wiadomości głosowe",
  kindFile: "Pliki",
  kindLine: (count: number, size: string) => `${count} · ${size}`,
  missingFiles: (n: number) => `W wybranych plikach zip brakuje ${n} ${pluralWord(n, "pliku", "plików", "plików")}. Czy wybrane są wszystkie części?`,
  skippedType: (n: number) =>
    `${plural(n, "plik ma", "pliki mają", "plików ma")} typ, którego Theta nie przyjmuje. Wiadomości zostaną przeniesione bez ${n === 1 ? "niego" : "nich"}.`,
  skippedSize: (n: number) => `${plural(n, "plik jest za duży", "pliki są za duże", "plików jest za dużych")}. Wiadomości zostaną przeniesione bez ${n === 1 ? "niego" : "nich"}.`,
  total: (size: string, max: string) => `Razem ${size} — jeden import może mieć najwyżej ${max}`,
  overCap: "To więcej, niż może mieć jeden import. Odznacz filmy lub pliki.",
  mappingTitle: "Kto jest kim?",
  mappingIntro:
    "Przypisz każde imię z Messengera do członka grupy. Osoby, których nie ma na Thecie, pojawią się pod swoim imieniem z dopiskiem „z importu” i po zakończeniu importu będzie można wysłać im link z zaproszeniem.",
  notOnTheta: "Nie ma na Thecie — zaproś później",
  mappingLabel: (name: string) => `Członek na Thecie dla: ${name}`,
  wrote: (n: number) => `${n.toLocaleString("pl-PL")} ${pluralWord(n, "wiadomość", "wiadomości", "wiadomości")}`,
  startUpload: "Wyślij do Thety",
  resumeUpload: "Kontynuuj",
  uploadingMessages: (done: number, total: number) => `Wysyłanie wiadomości… ${done} z ${total}`,
  uploadingFiles: (done: number, total: number, sizeDone: string, sizeTotal: string) => `Wysyłanie plików… ${done} z ${total} (${sizeDone} z ${sizeTotal})`,
  uploadTitle: "Wysyłanie do Thety",
  starting: "Rozpoczynanie…",
  stepMessages: "Wiadomości",
  stepFiles: "Zdjęcia, filmy i pliki",
  stepDone: "Gotowe",
  sendingFile: (name: string, size: string) => `Wysyłanie: ${name} (${size})`,
  bigFileNote: "Wysyłanie każdego dużego filmu może potrwać kilka minut — pasek przesuwa się wtedy powoli.",
  titleUploading: (percent: number, group: string) => `Wysłano ${percent}% · Import z Messengera · Administracja · ${group}`,
  etaUnknown: "Obliczanie pozostałego czasu…",
  eta: (minutes: number) =>
    minutes <= 1
      ? "Została około 1 minuta"
      : minutes < 60
        ? `Pozostały czas: około ${minutes} min`
        : `Pozostały czas: około ${Math.floor(minutes / 60)} godz. ${minutes % 60} min`,
  keepOpen:
    "Nie zamykaj okna podczas wysyłania. Jeśli je zamkniesz, wysyłanie się zatrzyma — ale nic nie przepadnie: otwórz stronę ponownie i wybierz te same pliki zip, a wysyłanie ruszy od miejsca, w którym zostało przerwane.",
  stop: "Zatrzymaj",
  stopping: "Zatrzymywanie…",
  failedFiles: (n: number) =>
    `Nie udało się wysłać ${n} ${pluralWord(n, "pliku", "plików", "plików")}. Kontynuuj, aby spróbować ponownie, lub importuj bez ${n === 1 ? "niego" : "nich"}.`,
  uploadFailed: "Nie udało się wysłać pliku",
  processing: (n: number) =>
    n === 1
      ? "1 film jest przetwarzany. Import będzie możliwy po zakończeniu."
      : `${plural(n, "film jest przetwarzany", "filmy są przetwarzane", "filmów jest przetwarzanych")}. Import będzie możliwy po zakończeniu.`,
  consent: "Wszyscy uczestnicy rozmowy zgadzają się na przeniesienie jej do Thety",
  consentHint: "Wiadomości staną się widoczne dla wszystkich członków grupy. Nikt nie dostanie powiadomienia o imporcie.",
  commit: "Importuj",
  committing: "Importowanie… może to potrwać około minuty.",
  draftFound: (title: string) => `Masz niedokończony import rozmowy „${title}”. Wybierz te same pliki zip, aby kontynuować.`,
  draftFilesMissing: (title: string, n: number) =>
    `Masz niedokończony import rozmowy „${title}”: ${plural(n, "plik nie został jeszcze wysłany", "pliki nie zostały jeszcze wysłane", "plików nie zostało jeszcze wysłanych")}. Wybierz te same pliki zip, aby kontynuować — albo importuj bez ${n === 1 ? "niego" : "nich"}.`,
  draftProcessing: (title: string) =>
    `Wszystko z rozmowy „${title}” jest już wysłane. Theta przygotowuje jeszcze tylko filmy — możesz w tym czasie zamknąć stronę i wrócić później.`,
  draftReady: (title: string) => `Wszystko z rozmowy „${title}” jest już wysłane i gotowe do importu.`,
  draftMismatch: "Niedokończony import powstał z innej wersji tej rozmowy. Odrzuć go i zacznij od nowa.",
  membersFailed: "Nie udało się wczytać członków grupy, więc nie można przypisać imion. Spróbuj odświeżyć stronę.",
  undated: (n: number) =>
    `${plural(n, "wiadomość bez prawidłowej daty zostanie pominięta", "wiadomości bez prawidłowej daty zostaną pominięte", "wiadomości bez prawidłowej daty zostanie pominiętych")}.`,
  filesRemaining: (n: number) =>
    `${plural(n, "plik nie został jeszcze wysłany", "pliki nie zostały jeszcze wysłane", "plików nie zostało jeszcze wysłanych")}. Kontynuuj lub importuj bez ${n === 1 ? "niego" : "nich"}.`,
  discard: "Odrzuć",
  discardTitle: "Odrzucić import?",
  discardBody: "To, co zostało dotąd wysłane, zostanie usunięte.",
  failedTitle: "Import się nie powiódł",
  doneTitle: (title: string) => `Zaimportowano rozmowę „${title}”`,
  doneSummary: (n: number, date: string) => `Wiadomości dodane do czatu grupowego: ${n.toLocaleString("pl-PL")}. Data importu: ${date}.`,
  namesTitle: "Imiona z Messengera",
  namesIntro:
    "Wyślij link z zaproszeniem osobom, których nie ma jeszcze na Thecie. Po założeniu konta przez ten link dołączą do grupy i otrzymają swoje wiadomości.",
  copyInvite: "Kopiuj link z zaproszeniem",
  copied: "Skopiowano",
  claimed: "wiadomości przypisane do konta",
  undo: "Cofnij import",
  undoTitle: "Cofnąć import?",
  undoBody: "Wszystkie zaimportowane wiadomości, zdjęcia i reakcje znikną z czatu grupowego. Wiadomości napisane później pozostaną.",
  undone: (title: string) => `Cofnięto import rozmowy „${title}”.`,
  somethingWrong: "Coś poszło nie tak. Spróbuj ponownie.",
  fromMessenger: (name: string) => `${name} · z importu`,
  imported: "z importu",
  openGroupChat: "Czat grupowy",
  unreadInChat: (n: number) =>
    `${plural(n, "nieprzeczytana wiadomość", "nieprzeczytane wiadomości", "nieprzeczytanych wiadomości")} na czacie grupowym`,
  navMessenger: "Import z Messengera",
  claimTitle: (group: string) => `Masz zaproszenie do grupy: ${group}`,
  claimBody: (name: string, n: number) =>
    `${n === 1 ? "Wiadomość" : `Wiadomości (${n.toLocaleString("pl-PL")})`} z czatu grupy na Messengerze z podpisem „${name}” ${n === 1 ? "będzie teraz Twoja" : "będą teraz Twoje"}, a Ty dołączysz do grupy.`,
  claimButton: "Dołącz i odbierz wiadomości",
  claimGone: "Ten link został już wykorzystany albo import został cofnięty.",
  claimGoneHint:
    "Jeśli link został wykorzystany przez Ciebie, czat grupy znajdziesz w swoich wiadomościach. W przeciwnym razie poproś o nowy link osobę, która go wysłała.",
  goToMessages: "Przejdź do swoich wiadomości",
  goToFeed: "Przejdź na stronę główną",
};

export default pl;
