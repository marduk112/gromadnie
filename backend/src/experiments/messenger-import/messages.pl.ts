import { plural } from "../../lib/pl.ts";

const pl = {
  onlyAdmins: "Tylko administratorzy grupy mogą importować czat z Messengera",
  anotherImport: "Trwa już import do czatu grupowego. Najpierw go odrzuć.",
  notADraft: "Ten import nie jest już wersją roboczą",
  unknownName: (name: string) => `Tego imienia nie ma w imporcie: ${name}`,
  beyondThread: "Wiadomość znajduje się poza wątkiem",
  wrongUpload: "Plik nie należy do czatu grupowego",
  notInThread: "Żadna wiadomość w wątku nie używa tego pliku",
  tooMuchMedia: (gb: string) => `Jeden import może mieć najwyżej ${gb} GB`,
  incomplete: "Nie wszystkie wiadomości są jeszcze wysłane",
  stillProcessing: (n: number) =>
    n === 1
      ? "Film jest jeszcze przetwarzany"
      : `${plural(n, "film jest jeszcze przetwarzany", "filmy są jeszcze przetwarzane", "filmów jest jeszcze przetwarzanych")}`,
  notStarted: "Nie udało się rozpocząć importu. Spróbuj ponownie.",
  notAMember: "Ta osoba nie należy do grupy",
  noLink: "To imię nie ma linku z zaproszeniem",
};

export default pl;
