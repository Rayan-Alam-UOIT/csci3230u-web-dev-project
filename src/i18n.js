// AI-assisted - see AI-USAGE.md #<23, 24>

import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.json";
import fr from "./locales/fr.json";
import ja from "./locales/ja.json";

function syncDocument() {
  document.documentElement.lang = i18n.resolvedLanguage || "en";
  document.title = i18n.t("meta.title");
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", i18n.t("meta.description"));
}

i18n.on("languageChanged", syncDocument);

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: en },
      fr: { translation: fr },
      ja: { translation: ja },
    },
    fallbackLng: "en",
    supportedLngs: ["en", "fr", "ja"],
    load: "languageOnly", 
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
    interpolation: { escapeValue: false },
  });

syncDocument();

export default i18n;