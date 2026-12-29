import type { ReactNode } from "react";

const pl = {
  titleOne: (group: string) => `Tylko dla członków grupy ${group}`,
  bodyOne: (group: ReactNode) => <>Aby zobaczyć wydarzenie, dołącz do grupy {group}.</>,
  titleMany: "Tylko dla członków",
  bodyMany: "Aby zobaczyć wydarzenie, musisz być członkiem co najmniej jednej z tych grup:",
  joinBodyOne: "Zapisać się możesz jako członek grupy, która organizuje to wydarzenie.",
  joinBodyMany: "Zapisać się możesz jako członek jednej z grup tego wydarzenia. Wybierz grupę, do której chcesz dołączyć:",
};

export default pl;
