import type { Membership } from "../../../admin/api";
import type { MemberSection, Sanction } from "../../../admin/logic";

const pl = {
  bot: "Bot",
  statusInvited: "Zaproszenie wysłane",
  statusPending: "Czeka na zatwierdzenie",
  statusExpelled: "Usunięcie z grupy",
  statusSuspended: "Zawieszenie",
  statusBanned: "Blokada",
  role: (role: Membership["role"]): string => ({ admin: "Administrator", moderator: "Moderator", member: "Członek" })[role],
  sanction: (action: Sanction, who: string): { title: string; text: string; confirm: string } =>
    ({
      suspender: {
        title: "Zawieś tymczasowo",
        text: `${who} przez wybraną liczbę dni nie może publikować, komentować ani reagować w grupie, ale zachowuje członkostwo i może czytać. Zawieszenie kończy się automatycznie.`,
        confirm: "Zawieś",
      },
      bortvis: { title: "Usuń członka", text: `${who} zniknie z grupy, ale może ponownie poprosić o dołączenie.`, confirm: "Usuń z grupy" },
      udeluk: { title: "Zablokuj na stałe", text: `${who}: trwała blokada w grupie, bez możliwości ponownego dołączenia.`, confirm: "Zablokuj" },
    })[action],
  searchMembers: "Szukaj członków...",
  membersLoadFailed: "Nie udało się wczytać członków.",
  section: (key: MemberSection): string => ({ active: "Członkowie", waiting: "Zaproszenia i prośby", removed: "Zablokowani i usunięci" })[key],
  showMoreForRest: "Pokaż więcej, aby zobaczyć resztę listy.",
  noMembersYet: "Nie ma jeszcze członków.",
  noMembersMatch: "Nikt z członków nie pasuje do wyszukiwania.",
  bannedUntil: (date: string) => `Do ${date}`,
  joinedVia: (group: string, by: string | null) =>
    by ? `Przez grupę ${group} (zaproszenie od: ${by})` : `Przez grupę ${group}`,
  roleFailed: "Nie zmieniono roli. Spróbuj ponownie.",
  makeAdminTitle: (name: string) => `Nadać rolę administratora: ${name}?`,
  makeAdminBody: "Administratorzy mogą zmieniać ustawienia grupy i role członków.",
  makeAdmin: "Nadaj rolę administratora",
  opensProfile: "Otwiera profil",
  status: "Status",
  until: "Do",
  reason: "Powód",
  roleHeading: "Rola",
  actions: "Działania",
  tempBan: "Zawieś tymczasowo",
  liftSuspension: "Cofnij zawieszenie",
  liftSuspensionBody: (who: string) => `${who} od razu może znów publikować w grupie i dostanie o tym informację.`,
  lift: "Cofnij",
  expel: "Usuń z grupy",
  banPermanently: "Zablokuj na stałe",
  actionFailed: "Nie udało się wykonać działania. Spróbuj ponownie.",
  numberOfDays: "Liczba dni",
  daysRange: "Liczba od 1 do 365.",
  reasonPlaceholder: "Napisz powód...",
};

export default pl;
