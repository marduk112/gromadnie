const pl = {
  iframeTitle: "Film z YouTube",
  play: "Odtwórz film z YouTube",
  brand: "YouTube",
  more: (n: number) => `Pokaż więcej (${n})`,
  row: (title: string | null, i: number, n: number) => `Odtwórz film z YouTube${title ? `: ${title}` : ""}, film ${i} z ${n}`,
};

export default pl;
