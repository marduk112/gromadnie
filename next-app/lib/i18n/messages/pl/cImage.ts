import { plural } from "../../pl";
import type { CoverFillKey } from "../../../coverFill";

const FILL_PL: Record<CoverFillKey, string> = { white: "Biały", black: "Czarny", indigo: "Fioletowy", lightIndigo: "Jasnofioletowy" };

const pl = {
  adjustAvatar: "Dopasuj zdjęcie profilowe",
  adjustCover: "Dopasuj zdjęcie w tle",
  cropHint: "Przeciągnij, aby przesunąć. Przewiń lub użyj suwaka, aby przybliżyć.",
  lowRes: "Zdjęcie ma niską rozdzielczość i może być nieostre. Rozważ wybranie większego.",
  loadFailed: "Nie można otworzyć tego zdjęcia. Spróbuj innego, na przykład JPG.",
  loadingImage: "Wczytywanie zdjęcia…",
  squareHint: "Przeciągnij kwadrat na fragment, który ma być widoczny jako miniatura.",
  squareLabel: "Miniatura",
  panLabel: "Zdjęcie. Przesuwaj je strzałkami na klawiaturze",
  zoom: "Powiększenie",
  zoomIn: "Przybliż",
  zoomOut: "Oddal",
  moveUp: "Przesuń zdjęcie w górę",
  moveDown: "Przesuń zdjęcie w dół",
  moveLeft: "Przesuń zdjęcie w lewo",
  moveRight: "Przesuń zdjęcie w prawo",
  squareLeft: "Przesuń kwadrat w lewo",
  squareRight: "Przesuń kwadrat w prawo",
  squareUp: "Przesuń kwadrat w górę",
  squareDown: "Przesuń kwadrat w dół",
  pauseGif: "Wstrzymaj GIF",
  playGif: "Odtwórz GIF",
  squarePreview: "Wygląd na liście",
  untitled: "Bez tytułu",
  fill: "Kolor tła",
  fillName: (key: CoverFillKey) => FILL_PL[key],
  stepCover: "Krok 1 z 2: Zdjęcie w tle",
  stepSquare: "Krok 2 z 2: Miniatura na liście",
  nextStep: "Dalej",
  viewer: "Przeglądarka zdjęć",
  closeViewer: "Zamknij przeglądarkę zdjęć",
  previous: "Poprzednie zdjęcie",
  next: "Następne zdjęcie",
  showImage: (n: number, total: number) => `Pokaż zdjęcie ${n} z ${total}`,
  playVideo: (n: number, total: number) => `Odtwórz film ${n} z ${total}`,
  position: (n: number, total: number) => `Zdjęcie ${n} z ${total}`,
  anonymous: "Anonim",
  comments: (n: number) => plural(n, "komentarz", "komentarze", "komentarzy"),
};

export default pl;
