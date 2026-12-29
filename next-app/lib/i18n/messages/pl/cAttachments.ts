const pl = {
  uploading: "Przesyłanie…",
  uploadingPercent: (pct: number) => `Przesyłanie… ${pct}%`,
  failed: "Błąd",
  processing: "Przetwarzanie",
  removeMedia: (kind: "video" | "image", n: number) => `Usuń ${kind === "video" ? "film" : "zdjęcie"} ${n}`,
  removeFile: (name: string) => `Usuń plik: ${name}`,
  moveLeft: (n: number) => `Przesuń element ${n} w lewo`,
  moveLeftTitle: "Przesuń w lewo",
  moveRight: (n: number) => `Przesuń element ${n} w prawo`,
  moveRightTitle: "Przesuń w prawo",
  addImage: "Dodaj zdjęcie",
  describeMedia: (images: number, videos: number) =>
    `Opisz ${[images > 1 ? "zdjęcia" : images ? "zdjęcie" : "", videos > 1 ? "filmy" : videos ? "film" : ""]
      .filter(Boolean)
      .join(" i ")}`,
  describeMissing: (n: number) => `brakuje: ${n}`,
  describeDone: "wszystko opisane",
  describeWhoImages: "Dodaj opis dla osób niedowidzących i dla wszystkich ze słabym internetem.",
  describeWhoVideos: "Dodaj opis dla osób niedowidzących, niesłyszących i słabosłyszących oraz dla wszystkich ze słabym internetem.",
  imageNumber: (n: number) => `Zdjęcie ${n}`,
  videoNumber: (n: number) => `Film ${n}`,
};

export default pl;
