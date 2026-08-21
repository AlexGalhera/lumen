export const TABS = [
  { id: "feed", label: "Feed", tab: "FEED" as const },
  { id: "oracoes", label: "Orações", tab: "PRAYER" as const },
  { id: "testemunhos", label: "Testemunhos", tab: "TESTIMONY" as const },
  { id: "estudos", label: "Estudos", tab: "STUDY" as const },
  { id: "duvidas", label: "Dúvidas honestas", tab: "QUESTION" as const },
] as const;

export type TabId = (typeof TABS)[number]["id"];

export function isTabId(v: string | undefined): v is TabId {
  return TABS.some((t) => t.id === v);
}
