// AI-assisted - see AI-USAGE.md #<28, 30>

import { LANG_ALIASES } from "../constants/languages";

export function getLocalised(names, lang, fallbackLang = "en") {
    if (!Array.isArray(names)) return null;
    const find = (l) => {
        const codes = (LANG_ALIASES[l] ?? [l])
            .filter(Boolean)
            .map((code) => code.toLowerCase());
        return codes
            .map((code) =>
                names.find((n) => n.language?.name?.toLowerCase() === code)?.name
            )
            .find(Boolean);
    };
    return find(lang) ?? find(fallbackLang) ?? null;
}

export function prettifySlug(slug = "") {
    return slug.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}