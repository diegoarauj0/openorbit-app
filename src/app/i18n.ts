import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import HttpBackend from "i18next-http-backend";
import i18n from "i18next";
import { STORAGE_KEY_CONSTANT } from "@/shared/constants/storageKey.constant";

// oxlint-disable import/no-named-as-default-member -- i18next default instance expõe .use() por API
void i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "en-US",
    supportedLngs: ["en-US", "pt-BR", "es-ES"],
    load: "currentOnly",
    ns: ["common", "app", "auth", "conversations", "peers", "replays", "settings"],
    defaultNS: "common",
    interpolation: {
      escapeValue: false,
    },
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },
    detection: {
      order: ["localStorage", "navigator", "htmlTag"],
      lookupLocalStorage: STORAGE_KEY_CONSTANT.LANGUAGE,
      caches: ["localStorage"],
      convertDetectedLanguage: (lng) => {
        const normalized = lng.toLowerCase();
        if (normalized.startsWith("pt")) return "pt-BR";
        if (normalized.startsWith("es")) return "es-ES";
        if (normalized.startsWith("en")) return "en-US";
        return lng;
      },
    },
    react: {
      useSuspense: false,
    },
  });

export { i18n };
