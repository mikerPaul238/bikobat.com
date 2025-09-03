// src/utils/i18n.ts
import { initReactI18next } from "react-i18next";
import i18n from "i18next";

import { Language, LocaleKeys } from "@/types/locales";

import { LocalStorageKeys } from "../constant/local-storage-keys";
import cn from "../translate/cn/translation.json";
import en from "../translate/en/translation.json";
import kr from "../translate/kr/translation.json";

type LocaleSources = Record<
  Language,
  {
    translation: LocaleKeys;
  }
>;

const resources: LocaleSources = {
  en: {
    translation: en,
  },
  kr: {
    translation: kr,
  },
  cn: {
    translation: cn,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem(LocalStorageKeys.Language) || "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
