import type { ReactNode } from "react";

const pl = {
  title: "Prywatność – Ustawienia",
  heading: "Prywatność",
  intro: (link: (text: string) => ReactNode) => <>Przeczytaj, jak przetwarzamy Twoje dane, w {link("polityce prywatności Theta")}.</>,
  dataHeading: "Twoje dane",
};

export default pl;
