import { defineMessages, klCase, klNum } from "../core";
import { plural } from "../pl";

/** "A, B og C": the last two joined by the language's "and". */
const list = (items: string[], and: string) =>
  items.length < 2 ? (items[0] ?? "") : `${items.slice(0, -1).join(", ")} ${and} ${items.at(-1)}`;
/** "1 ansøgning", "2 ansøgninger". */
const n2 = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/**
 * THE GROUP TREE ON THE WEB (OSO-1452, OSO-1375, OSO-1361): who can find and
 * join a sub-group (D17), switching it to members-only (D5), what leaving also leaves (D8),
 * an invitation into a members-only sub-group joining its parents (D9), moving a group (D13)
 * and the members-only marker in a parent's list. The app keeps its own copy
 * of the same Danish in `mobile/src/i18n/messages/subgroups.ts`.
 *
 * The Greenlandic is drafted (nutserut.gl back-translation) and owed a review
 * round on oversaet.theta.dk.
 */
export default defineMessages({
  da: {
    // D17: a sub-group's one question, in place of Offentlig / Privat / Skjult
    // (lib/subGroupWho.ts maps each answer). `null`: the direct parent is not
    // listed to the reader.
    whoLegend: "Hvem kan finde og blive medlem?",
    whoMembers: (parent: string | null) => `Medlemmer af ${parent ?? "overgruppen"}`,
    whoMembersHelp: "De kan finde gruppen, læse med og blive medlem.",
    whoMembersApproval: (parent: string | null) => `Medlemmer af ${parent ?? "overgruppen"}, efter godkendelse`,
    whoMembersApprovalHelp: "De kan finde gruppen og anmode om at blive medlem. Kun medlemmer kan læse med.",
    whoEveryone: "Alle på Theta",
    whoEveryoneHelp: "Alle kan finde gruppen i Udforsk, læse med og blive medlem.",
    whoEveryoneApproval: "Alle på Theta, efter godkendelse",
    whoEveryoneApprovalHelp: "Alle kan finde gruppen og anmode om at blive medlem. Kun medlemmer kan læse med.",
    whoInvited: "Kun inviterede",
    whoInvitedHelp: "Gruppen er skjult. Man kommer kun ind med en invitation.",
    // Said once the answer is saved: it saves on its own, apart from "Gem indstillinger".
    whoSaved: (answer: string) => `Gemt: ${answer}.`,
    /** The direct parent's name when the viewer may not see it. */
    theParentGroup: "overgruppen",
    audienceChangeFailed: "Kunne ikke ændre, hvem gruppen er for. Prøv igen.",
    // The privacy dialog's Offentlig, for a members-only sub-group (D4).
    privacyWarningPublicMembersOnly: (parent: string) =>
      `Gruppen bliver offentlig for medlemmer af ${parent}. De kan nu se og deltage i gruppen uden godkendelse.`,

    // D5: switching an open sub-group to members-only.
    flipTitle: (parent: string) => `Skift til kun medlemmer af ${parent}?`,
    flipBody: (parent: string) => `Disse medlemmer er ikke med i ${parent} og bliver fjernet fra gruppen:`,
    flipMore: (n: number) => (n === 1 ? "og 1 mere" : `og ${n} mere`),
    /** Applications and invitations the switch withdraws (plan W2's wording, as the app). */
    flipWithdrawn: (requests: number, invitations: number) =>
      `${list([...(requests > 0 ? [n2(requests, "ansøgning", "ansøgninger")] : []), ...(invitations > 0 ? [n2(invitations, "invitation", "invitationer")] : [])], "og")} trækkes også tilbage.`,
    flipDescendants: (n: number) =>
      n === 1 ? "1 medlemskab i en undergruppe fjernes også." : `${n} medlemskaber i undergrupper fjernes også.`,
    flipActorRemoved: (parent: string) =>
      `Du er ikke medlem af ${parent}, så du kan ikke gøre gruppen kun for dens medlemmer.`,
    flipConfirm: (n: number) => (n === 0 ? "Skift" : `Skift og fjern ${n}`),
    flipChecking: "Tjekker, hvem det gælder...",
    switching: "Skifter...",

    // D8: the leave dialog.
    alsoLeaves: (names: string[]) => `Du forlader også ${list(names, "og")}.`,
    alsoLeavesUnknown: "Vi kunne ikke se, om du også forlader undergrupper.",
    // D15: Bortvis / Udeluk, said to the admin who acts.
    removalAlso: (name: string, groups: string[]) => `${name} fjernes også fra ${list(groups, "og")}.`,
    removalUnknown: (name: string) => `Vi kunne ikke se, om ${name} også fjernes fra undergrupper.`,

    // D9 (OSO-1495): an invitation into a members-only sub-group also joins its parents.
    alsoJoins: (names: string[]) => `Du bliver også medlem af ${list(names, "og")}.`,
    nowMemberOfAll: (names: string[]) => `Du er nu medlem af ${list(names, "og")}.`,
    goTo: (name: string) => `Gå til ${name}`,
    /** Said to the inviter (no pronoun: we do not know the invitee's). */
    inviteeAlsoJoins: (who: string, names: string[]) =>
      `${who} er ikke medlem af ${list(names, "og")} endnu og bliver også medlem ved at takke ja.`,
    linkAlsoJoins: (names: string[]) => `Linket giver også adgang til ${list(names, "og")}.`,

    // D13: moving a group.
    // Not "Placering": the location field above it is called that. The app's word.
    moveTitle: "Flyt gruppen",
    placedUnder: (path: string) => `Gruppen ligger under ${path}.`,
    placedUnderHidden: "Gruppen ligger under en anden gruppe.",
    placedTop: "Gruppen ligger ikke under en anden gruppe.",
    detach: "Gør til selvstændig gruppe",
    detachHelp: "Gruppen og dens undergrupper bliver en gruppe for sig.",
    detachTitle: "Gør til selvstændig gruppe?",
    detachPrivacy: "Hvem kan se gruppen bagefter?",
    visibleToAll: "Gruppen bliver synlig for alle",
    detachConfirm: "Gør selvstændig",
    attach: "Flyt under en anden gruppe",
    attachHelp: "Du kan vælge blandt de grupper, du er administrator af.",
    attachSearch: "Søg efter en gruppe",
    /** OSO-1572: the list is only the groups the viewer administers, staff too. */
    attachAdminOnly: "Du kan kun flytte under grupper, du er admin af.",
    attachNone: "Der er ingen grupper, gruppen kan flyttes ind under.",
    attachPick: (name: string) => `Flyt under ${name}`,
    attachTitle: (name: string) => `Flyt gruppen under ${name}?`,
    attachConfirm: "Flyt",
    attachBack: "Vælg en anden gruppe",
    // OSO-1572: why a listed group cannot be picked (`unavailableReason`).
    unavailableTooDeep: "Grupper der allerede er undergrupper til undergrupper kan ikke have undergrupper (maks tre niveauer)",
    unavailable: "Kan ikke vælges",
    previewMembersOnly: (parent: string) => `Gruppen bliver kun for medlemmer af ${parent}.`,
    previewOpen: "Gruppen forbliver åben for alle.",
    /** A members-only sub-group whose new parent does not hold all its members (D13): it opens. */
    previewBecomesOpen: "Gruppen bliver åben for alle.",
    previewRemoved: (n: number) =>
      n === 1 ? "1 medlemskab i en undergruppe fjernes." : `${n} medlemskaber i undergrupper fjernes.`,
    previewActorRemoved: "Du mister selv et medlemskab ved flytningen.",
    previewChecking: "Tjekker flytningen...",
    moveFailed: "Kunne ikke flytte gruppen. Prøv igen.",
    moving: "Flytter...",
    moved: "Gruppen er flyttet.",

    // A parent's list of sub-groups.
    membersOnlyMarker: (parent: string) => `Kun for medlemmer af ${parent}`,
    wizardMembersOnly: "Undergrupperne er kun for gruppens medlemmer. Det kan ændres i undergruppens indstillinger.",
  },
  en: {
    whoLegend: "Who can find and join?",
    whoMembers: (parent) => `Members of ${parent ?? "the parent group"}`,
    whoMembersHelp: "They can find the group, read along and join.",
    whoMembersApproval: (parent) => `Members of ${parent ?? "the parent group"}, after approval`,
    whoMembersApprovalHelp: "They can find the group and ask to join. Only members can read along.",
    whoEveryone: "Everyone on Theta",
    whoEveryoneHelp: "Anyone can find the group in Explore, read along and join.",
    whoEveryoneApproval: "Everyone on Theta, after approval",
    whoEveryoneApprovalHelp: "Anyone can find the group and ask to join. Only members can read along.",
    whoInvited: "Invited only",
    whoInvitedHelp: "The group is hidden. People only get in with an invitation.",
    whoSaved: (answer) => `Saved: ${answer}.`,
    theParentGroup: "the parent group",
    audienceChangeFailed: "Couldn't change who the group is for. Please try again.",
    privacyWarningPublicMembersOnly: (parent) =>
      `The group will be public to members of ${parent}. They can see it and join without approval.`,

    flipTitle: (parent) => `Switch to only members of ${parent}?`,
    flipBody: (parent) => `These members are not in ${parent} and will be removed from the group:`,
    flipMore: (n) => (n === 1 ? "and 1 more" : `and ${n} more`),
    flipWithdrawn: (requests, invitations) =>
      `${list([...(requests > 0 ? [n2(requests, "request", "requests")] : []), ...(invitations > 0 ? [n2(invitations, "invitation", "invitations")] : [])], "and")} will also be withdrawn.`,
    flipDescendants: (n) => (n === 1 ? "1 membership in a subgroup is also removed." : `${n} memberships in subgroups are also removed.`),
    flipActorRemoved: (parent) =>
      `You are not a member of ${parent}, so you cannot make the group members-only.`,
    flipConfirm: (n) => (n === 0 ? "Switch" : `Switch and remove ${n}`),
    flipChecking: "Checking who it affects...",
    switching: "Switching...",

    alsoLeaves: (names) => `You also leave ${list(names, "and")}.`,
    alsoLeavesUnknown: "We could not check whether you also leave subgroups.",
    removalAlso: (name, groups) => `${name} is also removed from ${list(groups, "and")}.`,
    removalUnknown: (name) => `We could not check whether ${name} is also removed from subgroups.`,

    alsoJoins: (names) => `You will also become a member of ${list(names, "and")}.`,
    nowMemberOfAll: (names) => `You are now a member of ${list(names, "and")}.`,
    goTo: (name) => `Go to ${name}`,
    inviteeAlsoJoins: (who, names) =>
      `${who} is not a member of ${list(names, "and")} yet and will also become one by accepting.`,
    linkAlsoJoins: (names) => `The link also gives access to ${list(names, "and")}.`,

    moveTitle: "Move the group",
    placedUnder: (path) => `The group sits under ${path}.`,
    placedUnderHidden: "The group sits under another group.",
    placedTop: "The group does not sit under another group.",
    detach: "Make it a standalone group",
    detachHelp: "The group and its subgroups become a group of their own.",
    detachTitle: "Make it a standalone group?",
    detachPrivacy: "Who can see the group afterwards?",
    visibleToAll: "The group becomes visible to everyone",
    detachConfirm: "Make standalone",
    attach: "Move under another group",
    attachHelp: "You can choose among the groups you are an admin of.",
    attachSearch: "Search for a group",
    attachAdminOnly: "You can only move it under groups you are an admin of.",
    attachNone: "There are no groups this group can be moved under.",
    attachPick: (name) => `Move under ${name}`,
    attachTitle: (name) => `Move the group under ${name}?`,
    attachConfirm: "Move",
    attachBack: "Choose another group",
    unavailableTooDeep: "Groups that are already sub-groups of sub-groups cannot have sub-groups (max three levels)",
    unavailable: "Cannot be chosen",
    previewMembersOnly: (parent) => `The group becomes only for members of ${parent}.`,
    previewOpen: "The group stays open to everyone.",
    previewBecomesOpen: "The group becomes open to everyone.",
    previewRemoved: (n) =>
      n === 1 ? "1 membership in a subgroup is removed." : `${n} memberships in subgroups are removed.`,
    previewActorRemoved: "You lose a membership of your own in the move.",
    previewChecking: "Checking the move...",
    moveFailed: "Couldn't move the group. Please try again.",
    moving: "Moving...",
    moved: "The group has been moved.",

    membersOnlyMarker: (parent) => `Only for members of ${parent}`,
    wizardMembersOnly: "The subgroups are only for the group's members. You can change that in the subgroup's settings.",
  },
  kl: {
    // Drafted 2026-11-09 (nutserut.gl, back-translated); owed a review round.
    // The `null` parent is "eqimattani pingaarnerni", inflected by hand.
    whoLegend: "Kikkut eqimattaq nassaarisinnaavaat ilaasortanngorsinnaallutillu?",
    whoMembers: (parent) => `${parent ? klCase(parent, "-mi", "-imi") : "Eqimattani pingaarnerni"} ilaasortat`,
    whoMembersHelp: "Taakku eqimattaq nassaarisinnaavaat, atuarsinnaallugu ilaasortanngorsinnaallutillu.",
    whoMembersApproval: (parent) =>
      `${parent ? klCase(parent, "-mi", "-imi") : "Eqimattani pingaarnerni"} ilaasortat, akuerineqareerunik`,
    whoMembersApprovalHelp:
      "Taakku eqimattaq nassaarisinnaavaat ilaasortanngornissamullu qinnuteqarsinnaallutik. Ilaasortat kisimik atuarsinnaavaat.",
    whoEveryone: "Theta-mi tamarmik",
    whoEveryoneHelp: "Kikkut tamarmik eqimattaq Misissuinermi nassaarisinnaavaat, atuarsinnaallugu ilaasortanngorsinnaallutillu.",
    whoEveryoneApproval: "Theta-mi tamarmik, akuerineqareerunik",
    whoEveryoneApprovalHelp:
      "Kikkut tamarmik eqimattaq nassaarisinnaavaat ilaasortanngornissamullu qinnuteqarsinnaallutik. Ilaasortat kisimik atuarsinnaavaat.",
    whoInvited: "Qaaqqusaasimasut kisimik",
    whoInvitedHelp: "Eqimattaq toqqorsimavoq. Qaaqqusissut atorlugu kisimi ilaasortanngortoqarsinnaavoq.",
    whoSaved: (answer) => `Toqqorneqareerpoq: ${answer}.`,
    theParentGroup: "eqimattat pingaarnerit",
    audienceChangeFailed: "Eqimattaq kikkunnut atuunnersoq allanngortinneqarsinnaanngilaq. Misileeqqigit.",
    privacyWarningPublicMembersOnly: (parent) =>
      `Eqimattaq ${klCase(parent, "-mi", "-imi")} ilaasortanut ammasuuvoq. Taakku akuerineqaqqaaratik eqimattaq takusinnaallugulu peqataaffigisinnaavaat.`,

    flipTitle: (parent) => `${parent}: ilaasortanut kisimi atuutilersinniarpiuk?`,
    flipBody: (parent) => `Ilaasortat makku ${klCase(parent, "-mi", "-imi")} ilaasortaanngillat, eqimattamillu piiarneqassapput:`,
    flipMore: (n) => `allat ${klNum(n, "-t", "-it")}`,
    flipWithdrawn: (requests, invitations) =>
      `Aamma peerneqassapput: ${list([...(requests > 0 ? [`qinnuteqaatit ${klNum(requests, "-t", "-it")}`] : []), ...(invitations > 0 ? [`qaaqqusissutit ${klNum(invitations, "-t", "-it")}`] : [])], "aamma")}.`,
    flipDescendants: (n) => `Eqimattani ataaniittuni ilaasortaanerit ${klNum(n, "-t", "-it")} aamma peerneqassapput.`,
    flipActorRemoved: (parent) =>
      `${klCase(parent, "-mi", "-imi")} ilaasortaanngilatit, taamaattumik eqimattaq ilaasortanut kisimi atuuttussanngortissinnaanngilat.`,
    flipConfirm: (n) => (n === 0 ? "Allanngortiguk" : `Allanngortiguk ${klNum(n, "-llu", "-illu")} piiarlugit`),
    flipChecking: "Kikkunnut tunngasuunersoq misissorneqarpoq...",
    switching: "Allanngortinneqarpoq...",

    alsoLeaves: (names) => `Aamma qimassavatit: ${list(names, "aamma")}.`,
    alsoLeavesUnknown: "Takusinnaanngilarput eqimattanik ataaniittunik aamma qimassanersutit.",
    removalAlso: (name, groups) => `${name} aamma peerneqassaaq makkunannga: ${list(groups, "aamma")}.`,
    removalUnknown: (name) => `Takusinnaanngilarput ${name} eqimattanit ataaniittunit aamma peerneqassanersoq.`,

    // OSO-1495, drafted 2026-11-12 (nutserut.gl); owed a review round.
    alsoJoins: (names) => `Aamma ilaasortanngussaatit: ${list(names, "aamma")}.`,
    nowMemberOfAll: (names) => `Maanna ilaasortaavutit: ${list(names, "aamma")}.`,
    goTo: (name) => `${name} takuuk`,
    inviteeAlsoJoins: (who, names) =>
      `${who} suli ilaasortaanngilaq: ${list(names, "aamma")}. Akuerinnikkuni aamma ilaasortanngussaaq.`,
    linkAlsoJoins: (names) => `Linki aamma iserfiuvoq: ${list(names, "aamma")}.`,

    moveTitle: "Eqimattaq nuuguk",
    placedUnder: (path) => `Eqimattaq ${klCase(path, "-p", "-ip")} ataaniippoq.`,
    placedUnderHidden: "Eqimattaq eqimattap allap ataaniippoq.",
    placedTop: "Eqimattaq eqimattap allap ataaniinngilaq.",
    detach: "Eqimattanngortiguk namminiilivissoq",
    detachHelp: "Eqimattaq eqimattaalu ataaniittut eqimattanngussapput namminiilivissut.",
    detachTitle: "Eqimattanngortinniarpiuk namminiilivissoq?",
    detachPrivacy: "Kikkut kingorna eqimattaq takusinnaavaat?",
    visibleToAll: "Eqimattaq tamanut takussaalissaaq",
    detachConfirm: "Namminiilivissunngortiguk",
    attach: "Eqimattap allap ataanut nuuguk",
    attachHelp: "Eqimattat aqutsisuuffigisatit akornanni toqqaasinnaavutit.",
    attachSearch: "Eqimattamik ujarlerit",
    attachAdminOnly: "Eqimattat aqutsisuuffigisatit kisiisa ataannut nuussisinnaavutit.",
    attachNone: "Eqimattanik nuuffigineqarsinnaasunik peqanngilaq.",
    attachPick: (name) => `${klCase(name, "-p", "-ip")} ataanut nuuguk`,
    attachTitle: (name) => `Eqimattaq ${klCase(name, "-p", "-ip")} ataanut nuunniarpiuk?`,
    attachConfirm: "Nuuguk",
    attachBack: "Eqimattamik allamik toqqaagit",
    unavailableTooDeep: "Eqimattat ataaniittut ataaniittuusut eqimattanik ataaniittunik peqarsinnaanngillat (annerpaamik qaffasissutsit pingasut)",
    unavailable: "Toqqarneqarsinnaanngilaq",
    previewMembersOnly: (parent) => `Eqimattaq ${klCase(parent, "-mi", "-imi")} ilaasortanut kisimi atuutilissaaq.`,
    previewOpen: "Eqimattaq tamanut ammasuujuassaaq.",
    previewBecomesOpen: "Eqimattaq tamanut ammasunngussaaq.",
    previewRemoved: (n) => `Eqimattani ataaniittuni ilaasortaanerit ${klNum(n, "-t", "-it")} peerneqassapput.`,
    previewActorRemoved: "Nuussinikkut nammineq ilaasortaanerit ataaseq peerneqassaaq.",
    previewChecking: "Nuussineq misissorneqarpoq...",
    moveFailed: "Eqimattaq nuunneqarsinnaanngilaq. Misileeqqigit.",
    moving: "Nuunneqarpoq...",
    moved: "Eqimattaq nuunneqarpoq.",

    membersOnlyMarker: (parent) => `${parent}: ilaasortanut kisimi`,
    wizardMembersOnly:
      "Eqimattat ataaniittut eqimattap ilaasortaanut kisimi atuupput. Eqimattap ataaniittup inissiffissaani allanngortinneqarsinnaavoq.",
  },
  // Greenlandic not yet reviewed: shown in Danish (OSO-1646).
  klPending: [
    "alsoJoins", "alsoLeaves", "alsoLeavesUnknown", "attach", "attachAdminOnly", "attachBack",
    "attachHelp", "attachNone", "attachPick", "attachSearch", "attachTitle",
    "audienceChangeFailed", "detach", "detachConfirm", "detachHelp", "detachPrivacy",
    "detachTitle", "flipActorRemoved", "flipBody", "flipChecking", "flipConfirm",
    "flipDescendants", "flipMore", "flipTitle", "flipWithdrawn", "goTo", "inviteeAlsoJoins",
    "linkAlsoJoins", "membersOnlyMarker", "moveFailed", "moveTitle", "moved", "moving",
    "nowMemberOfAll", "placedTop", "placedUnder", "placedUnderHidden", "previewActorRemoved",
    "previewBecomesOpen", "previewChecking", "previewMembersOnly", "previewOpen", "previewRemoved",
    "privacyWarningPublicMembersOnly", "removalAlso", "removalUnknown", "theParentGroup",
    "unavailable", "unavailableTooDeep", "visibleToAll", "whoEveryone", "whoEveryoneApproval",
    "whoEveryoneApprovalHelp", "whoEveryoneHelp", "whoInvited", "whoInvitedHelp", "whoLegend",
    "whoMembers", "whoMembersApproval", "whoMembersApprovalHelp", "whoMembersHelp", "whoSaved",
    "wizardMembersOnly",
  ],
  pl: {
    whoLegend: "Kto może znaleźć grupę i do niej dołączyć?",
    whoMembers: (parent) => `Członkowie grupy ${parent ?? "nadrzędnej"}`,
    whoMembersHelp: "Mogą znaleźć grupę, czytać jej treści i dołączyć.",
    whoMembersApproval: (parent) => `Członkowie grupy ${parent ?? "nadrzędnej"}, po zatwierdzeniu`,
    whoMembersApprovalHelp: "Mogą znaleźć grupę i poprosić o dołączenie. Czytać mogą tylko członkowie.",
    whoEveryone: "Wszyscy na Theta",
    whoEveryoneHelp: "Każdy może znaleźć grupę w Odkrywaj, czytać jej treści i dołączyć.",
    whoEveryoneApproval: "Wszyscy na Theta, po zatwierdzeniu",
    whoEveryoneApprovalHelp: "Każdy może znaleźć grupę i poprosić o dołączenie. Czytać mogą tylko członkowie.",
    whoInvited: "Tylko zaproszeni",
    whoInvitedHelp: "Grupa jest ukryta. Można do niej wejść tylko z zaproszeniem.",
    whoSaved: (answer) => `Zapisano: ${answer}.`,
    // Always read after "grupy": "członków grupy nadrzędnej".
    theParentGroup: "nadrzędnej",
    audienceChangeFailed: "Nie udało się zmienić, dla kogo jest grupa. Spróbuj ponownie.",
    privacyWarningPublicMembersOnly: (parent) =>
      `Grupa będzie publiczna dla członków grupy ${parent}. Będą mogli ją zobaczyć i dołączyć bez zatwierdzenia.`,

    flipTitle: (parent) => `Zmienić na „tylko członkowie grupy ${parent}”?`,
    flipBody: (parent) => `Te osoby nie należą do grupy ${parent} i zostaną usunięte z grupy:`,
    flipMore: (n) => `i jeszcze ${n}`,
    flipWithdrawn: (requests, invitations) =>
      `Wycofane zostaną też: ${list([...(requests > 0 ? [plural(requests, "prośba", "prośby", "próśb")] : []), ...(invitations > 0 ? [plural(invitations, "zaproszenie", "zaproszenia", "zaproszeń")] : [])], "i")}.`,
    flipDescendants: (n) => `Usuwane są też członkostwa w podgrupach: ${n}.`,
    flipActorRemoved: (parent) =>
      `Nie należysz do grupy ${parent}, więc nie możesz ograniczyć grupy do jej członków.`,
    flipConfirm: (n) => (n === 0 ? "Zmień" : `Zmień i usuń: ${n}`),
    flipChecking: "Sprawdzanie, kogo to dotyczy...",
    switching: "Zmienianie...",

    alsoLeaves: (names) => `Opuścisz też ${names.length === 1 ? "grupę" : "grupy"}: ${list(names, "i")}.`,
    alsoLeavesUnknown: "Nie udało się sprawdzić, czy opuścisz też podgrupy.",
    removalAlso: (name, groups) =>
      `${name}: usunięcie obejmie też ${groups.length === 1 ? "grupę" : "grupy"} ${list(groups, "i")}.`,
    removalUnknown: (name) => `Nie udało się sprawdzić, czy usunięcie (${name}) obejmie też podgrupy.`,

    alsoJoins: (names) => `Dołączysz też do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,
    nowMemberOfAll: (names) => `Należysz teraz do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,
    goTo: (name) => `Przejdź do: ${name}`,
    inviteeAlsoJoins: (who, names) =>
      `${who} nie należy jeszcze do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}. Przyjęcie zaproszenia oznacza też dołączenie do ${names.length === 1 ? "niej" : "nich"}.`,
    linkAlsoJoins: (names) => `Link daje też dostęp do ${names.length === 1 ? "grupy" : "grup"}: ${list(names, "i")}.`,

    moveTitle: "Przenieś grupę",
    placedUnder: (path) => `Grupa znajduje się w: ${path}.`,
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
    attachPick: (name) => `Przenieś do: ${name}`,
    attachTitle: (name) => `Przenieść grupę do: ${name}?`,
    attachConfirm: "Przenieś",
    attachBack: "Wybierz inną grupę",
    unavailableTooDeep: "Podgrupy podgrup nie mogą mieć własnych podgrup (maksymalnie trzy poziomy)",
    unavailable: "Nie można wybrać",
    previewMembersOnly: (parent) => `Grupa będzie tylko dla członków grupy ${parent}.`,
    previewOpen: "Grupa pozostanie otwarta dla wszystkich.",
    previewBecomesOpen: "Grupa stanie się otwarta dla wszystkich.",
    previewRemoved: (n) => `Usuwane członkostwa w podgrupach: ${n}.`,
    previewActorRemoved: "Przez przeniesienie stracisz jedno z własnych członkostw.",
    previewChecking: "Sprawdzanie przeniesienia...",
    moveFailed: "Nie udało się przenieść grupy. Spróbuj ponownie.",
    moving: "Przenoszenie...",
    moved: "Grupa została przeniesiona.",

    membersOnlyMarker: (parent) => `Tylko dla członków grupy ${parent}`,
    wizardMembersOnly: "Podgrupy są tylko dla członków grupy. Można to zmienić w ustawieniach podgrupy.",
  },
});
