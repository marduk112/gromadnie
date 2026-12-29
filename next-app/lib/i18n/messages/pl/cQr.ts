const pl = {
  open: "Kod QR",
  title: "Kod QR do linku",
  help: "Umieść kod na plakacie lub w poście. Każdy, kto zeskanuje go telefonem, trafi pod Twój link.",
  alt: (name: string) => (name ? `Kod QR: ${name}` : "Kod QR do linku z zaproszeniem"),
  downloadPng: "Pobierz PNG",
  downloadSvg: "Pobierz SVG",
  formats: "PNG na ekrany i do postów. SVG do druku, można je dowolnie skalować.",
  couldNotSave: "Nie udało się zapisać obrazka.",
};

export default pl;
