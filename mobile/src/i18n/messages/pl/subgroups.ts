import { plural } from "../../pl";

/** "A, B i C", as the web's `list`. */
const list = (items: string[], and: string) =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;

const pl = {
  whoLegend: "Kto może znaleźć grupę i do niej dołączyć?",
  whoMembers: (parent: string | null) => `Członkowie grupy ${parent ?? "nadrzędnej"}`,
  whoMembersHelp: "Mogą znaleźć grupę, czytać jej treści i dołączyć.",
  whoMembersApproval: (parent: string | null) => `Członkowie grupy ${parent ?? "nadrzędnej"}, po zatwierdzeniu`,
  whoMembersApprovalHelp: "Mogą znaleźć grupę i poprosić o dołączenie. Czytać mogą tylko członkowie.",
  whoEveryone: "Wszyscy na Theta",
  whoEveryoneHelp: "Każdy może znaleźć grupę w Odkrywaj, czytać jej treści i dołączyć.",
  whoEveryoneApproval: "Wszyscy na Theta, po zatwierdzeniu",
  whoEveryoneApprovalHelp: "Każdy może znaleźć grupę i poprosić o dołączenie. Czytać mogą tylko członkowie.",
  whoInvited: "Tylko zaproszeni",
  whoInvitedHelp: "Grupa jest ukryta. Można do niej wejść tylko z zaproszeniem.",
  whoSaved: (answer: string) => `Zapisano: ${answer}.`,
  membersOnlyMarker: (parent: string) => `Tylko dla członków grupy ${parent}`,
  flipTitle: (parent: string | null) => `Zmienić na „tylko członkowie grupy ${parent ?? "nadrzędnej"}”?`,
  privacyWarningPublicMembersOnly: (parent: string | null) =>
    `Grupa będzie publiczna dla członków grupy ${parent ?? "nadrzędnej"}. Będą mogli ją zobaczyć i dołączyć bez zatwierdzenia.`,
  flipBody: (parent: string | null) => `Te osoby nie należą do grupy ${parent ?? "nadrzędnej"} i zostaną usunięte z grupy:`,
  unnamed: (n: number) => `i jeszcze ${n}`,
  withdrawn: (applications: number, invitations: number) =>
    `Wycofane zostaną też: ${list([...(applications > 0 ? [plural(applications, "prośba", "prośby", "próśb")] : []), ...(invitations > 0 ? [plural(invitations, "zaproszenie", "zaproszenia", "zaproszeń")] : [])], "i")}.`,
  descendants: (n: number) => `Usuwane są też członkostwa w podgrupach: ${n}.`,
  flipConfirm: (n: number) => (n > 0 ? `Zmień i usuń: ${n}` : "Zmień"),
  notParentMember: (parent: string | null) => `Nie należysz do grupy ${parent ?? "nadrzędnej"}, więc nie możesz ograniczyć grupy do jej członków.`,
  previewFailed: "Nie udało się zmienić, dla kogo jest grupa. Spróbuj ponownie.",
  alsoLeaves: (names: string) => `Opuścisz też: ${names}.`,
  inviteeAlsoJoins: (who: string, names: string[]) =>
    `${who} nie należy jeszcze do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}. Przyjęcie zaproszenia oznacza też dołączenie do ${names.length === 1 ? "niej" : "nich"}.`,
  linkAlsoJoins: (names: string[]) => `Link daje też dostęp do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,
  alsoLeavesUnknown: "Nie udało się sprawdzić, czy opuścisz też podgrupy.",
  removalAlso: (name: string, groups: string[]) =>
    `${name}: usunięcie obejmie też ${groups.length === 1 ? "grupę" : "grupy"} ${list(groups, "i")}.`,
  removalUnknown: (name: string) => `Nie udało się sprawdzić, czy usunięcie (${name}) obejmie też podgrupy.`,
  and: "i",
  moveTitle: "Przenieś grupę",
  detach: "Przekształć w samodzielną grupę",
  attach: "Przenieś do innej grupy",
  visibleToAll: "Grupa stanie się widoczna dla wszystkich",
  searchGroups: "Wyszukaj grupę",
  attachAdminOnly: "Można przenieść ją tylko do grup, w których masz rolę administratora.",
  noTargets: "Nie ma grup, do których można przenieść tę grupę.",
  targetsFailed: "Nie udało się wczytać grup.",
  unavailableTooDeep: "Podgrupy podgrup nie mogą mieć własnych podgrup (maksymalnie trzy poziomy)",
  unavailable: "Nie można wybrać",
  willBeMembersOnly: (parent: string) => `Grupa będzie tylko dla członków grupy ${parent}.`,
  staysOpen: "Grupa pozostanie otwarta dla wszystkich.",
  becomesOpen: "Grupa stanie się otwarta dla wszystkich.",
  moveRemoves: (n: number) => `Usuwane członkostwa w podgrupach: ${n}.`,
  moveRemovesYou: "Przez przeniesienie stracisz jedno z własnych członkostw.",
  moveConfirm: (parent: string) => `Przenieś do: ${parent}`,
  moved: "Grupa została przeniesiona.",
  detached: "Grupa jest teraz samodzielna.",
  moveFailed: "Nie udało się przenieść grupy. Spróbuj ponownie.",
};

export default pl;
