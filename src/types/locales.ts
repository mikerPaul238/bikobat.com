import JsonDictionary from "@/translate/en/translation.json";

export enum Language {
  EN = "en",
  KR = "kr",
  CN = "cn",
}

export type ListLocales = Record<Language, string>;

export type LocaleKeys = Record<keyof typeof JsonDictionary, string>;
