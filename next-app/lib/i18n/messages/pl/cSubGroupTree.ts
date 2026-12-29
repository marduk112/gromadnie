import { plural } from "../../pl";

/** "A, B og C": the last two joined by the language's "and". */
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
  // Always read after "grupy": "członków grupy nadrzędnej".
  theParentGroup: "nadrzędnej",
  audienceChangeFailed: "Nie udało się zmienić, dla kogo jest grupa. Spróbuj ponownie.",
  privacyWarningPublicMembersOnly: (parent: string) =>
    `Grupa będzie publiczna dla członków grupy ${parent}. Będą mogli ją zobaczyć i dołączyć bez zatwierdzenia.`,

  flipTitle: (parent: string) => `Zmienić na „tylko członkowie grupy ${parent}”?`,
  flipBody: (parent: string) => `Te osoby nie należą do grupy ${parent} i zostaną usunięte z grupy:`,
  flipMore: (n: number) => `i jeszcze ${n}`,
  flipWithdrawn: (requests: number, invitations: number) =>
    `Wycofane zostaną też: ${list([...(requests > 0 ? [plural(requests, "prośba", "prośby", "próśb")] : []), ...(invitations > 0 ? [plural(invitations, "zaproszenie", "zaproszenia", "zaproszeń")] : [])], "i")}.`,
  flipDescendants: (n: number) => `Usuwane są też członkostwa w podgrupach: ${n}.`,
  flipActorRemoved: (parent: string) =>
    `Nie należysz do grupy ${parent}, więc nie możesz ograniczyć grupy do jej członków.`,
  flipConfirm: (n: number) => (n === 0 ? "Zmień" : `Zmień i usuń: ${n}`),
  flipChecking: "Sprawdzanie, kogo to dotyczy...",
  switching: "Zmienianie...",

  alsoLeaves: (names: string[]) => `Opuścisz też ${names.length === 1 ? "grupę" : "grupy"}: ${list(names, "i")}.`,
  alsoLeavesUnknown: "Nie udało się sprawdzić, czy opuścisz też podgrupy.",
  removalAlso: (name: string, groups: string[]) =>
    `${name}: usunięcie obejmie też ${groups.length === 1 ? "grupę" : "grupy"} ${list(groups, "i")}.`,
  removalUnknown: (name: string) => `Nie udało się sprawdzić, czy usunięcie (${name}) obejmie też podgrupy.`,

  alsoJoins: (names: string[]) => `Dołączysz też do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,
  nowMemberOfAll: (names: string[]) => `Należysz teraz do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,
  goTo: (name: string) => `Przejdź do: ${name}`,
  inviteeAlsoJoins: (who: string, names: string[]) =>
    `${who} nie należy jeszcze do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}. Przyjęcie zaproszenia oznacza też dołączenie do ${names.length === 1 ? "niej" : "nich"}.`,
  linkAlsoJoins: (names: string[]) => `Link daje też dostęp do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,

  moveTitle: "Przenieś grupę",
  placedUnder: (path: string) => `Grupa znajduje się w: ${path}.`,
  placedUnderHidden: "Grupa znajduje się w innej grupie.",
  placedTop: "Grupa nie należy do żadnej innej grupy.",
  detach: "Przekształć w samodzielną grupę",
  detachHelp: "Grupa wraz z podgrupami stanie się osobną grupą.",
  detachTitle: "Przekształcić w samodzielną grupę?",
  detachPrivacy: "Kto ma potem widzieć grupę?",
  visibleToAll: "Grupa stanie się widoczna dla wszystkich",
  detachConfirm: "Usamodzielnij",
  attach: "Przenieś do innej grupy",
  attachHelp: "Możesz wybierać spośród grup, w których masz rolę administratora.",
  attachSearch: "Wyszukaj grupę",
  attachAdminOnly: "Można przenieść ją tylko do grup, w których masz rolę administratora.",
  attachNone: "Nie ma grup, do których można przenieść tę grupę.",
  attachPick: (name: string) => `Przenieś do: ${name}`,
  attachTitle: (name: string) => `Przenieść grupę do: ${name}?`,
  attachConfirm: "Przenieś",
  attachBack: "Wybierz inną grupę",
  unavailableTooDeep: "Podgrupy podgrup nie mogą mieć własnych podgrup (maksymalnie trzy poziomy)",
  unavailable: "Nie można wybrać",
  previewMembersOnly: (parent: string) => `Grupa będzie tylko dla członków grupy ${parent}.`,
  previewOpen: "Grupa pozostanie otwarta dla wszystkich.",
  previewBecomesOpen: "Grupa stanie się otwarta dla wszystkich.",
  previewRemoved: (n: number) => `Usuwane członkostwa w podgrupach: ${n}.`,
  previewActorRemoved: "Przez przeniesienie stracisz jedno z własnych członkostw.",
  previewChecking: "Sprawdzanie przeniesienia...",
  moveFailed: "Nie udało się przenieść grupy. Spróbuj ponownie.",
  moving: "Przenoszenie...",
  moved: "Grupa została przeniesiona.",

  membersOnlyMarker: (parent: string) => `Tylko dla członków grupy ${parent}`,
  wizardMembersOnly: "Podgrupy są tylko dla członków grupy. Można to zmienić w ustawieniach podgrupy.",
};

export default pl;
