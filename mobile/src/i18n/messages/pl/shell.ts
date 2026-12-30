import type { TabKey } from "../../../tabs";

const pl = {
  tab: (key: TabKey): string => ({ feed: "Aktualności", grupper: "Grupy", begivenheder: "Wydarzenia", beskeder: "Wiadomości", notifikationer: "Powiadomienia", profil: "Profil" })[key],
  tabUnread: (label: string, count: number) => `${label}, nieprzeczytane: ${count}`,
  tabOffline: (label: string) => `${label}, offline`,
};

export default pl;
