import ptBR from "./messages/pt-BR.json";
import en from "./messages/en.json";

const messages: Record<string, typeof en> = {
  pt: ptBR,
  en: en,
};

export function getMessages(locale: string) {
  return messages[locale] || messages.en;
}

export function t(locale: string, path: string): string {
  const msgs = getMessages(locale);
  const keys = path.split(".");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let current: any = msgs;
  for (const key of keys) {
    current = current?.[key];
    if (current === undefined) return path;
  }
  return typeof current === "string" ? current : path;
}
