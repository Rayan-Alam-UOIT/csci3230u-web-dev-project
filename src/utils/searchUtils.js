// AI-assisted - see AI-USAGE.md #<26, 33>
import { LANG_ALIASES } from "../constants/languages";

export function normalize(text = "") {
   return text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
}

function compact(text = "") {
   return normalize(text)
      .replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60))
      .replace(/[^\p{L}\p{N}\p{M}]/gu, "");
}

export function matchesSearch(pokemon, query, lang) {
   const q = compact(query);
   if (!q) return true;

   const langCodes = [...(LANG_ALIASES[lang] ?? [lang]), "en"]
      .filter(Boolean)
      .map((code) => code.toLowerCase());

   const localisedNames = (pokemon.names ?? [])
      .filter((n) => langCodes.includes(n.language?.name?.toLowerCase()))
      .map((n) => n.name);

   const candidates = [pokemon.name, ...localisedNames].filter(Boolean);

   return candidates.some((candidate) => compact(candidate).includes(q));
}