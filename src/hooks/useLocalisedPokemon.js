// AI-assisted - see AI-USAGE.md #<28, 30>

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useResourceNames } from "./useResourceNames";
import { getLocalised, prettifySlug } from "../utils/localisation";

export function useLocalisedPokemon(pokemon) {
    const { i18n } = useTranslation();
    const lang = i18n.resolvedLanguage;
    const typeNames = useResourceNames("type");
    const abilityNames = useResourceNames("ability");
    const moveNames = useResourceNames("move");
    const eggGroupNames = useResourceNames("egg-group");

    return useMemo(() => {
        if (!pokemon) return null;
        const label = (table, slug) =>
            getLocalised(table?.get(slug), lang) ?? prettifySlug(slug);

        return {
            ...pokemon,
            displayName: getLocalised(pokemon.names, lang) ?? prettifySlug(pokemon.name),
            types: pokemon.types.map((slug) => ({ slug, label: label(typeNames, slug) })),
            abilities: pokemon.abilities.map((ability) => {
                const slug = typeof ability === "string" ? ability : ability.name;
                return {
                    slug,
                    label: label(abilityNames, slug),
                    isHidden: typeof ability !== "string" && ability.isHidden,
                };
            }),
            eggGroups: pokemon.eggGroups.map((slug) => ({ slug, label: label(eggGroupNames, slug) })),
            moves: pokemon.moves.map((m) => ({ ...m, label: label(moveNames, m.name) })),
            description: getLocalised(pokemon.descriptions, lang) ?? pokemon.description,
        };
    }, [pokemon, lang, typeNames, abilityNames, eggGroupNames, moveNames]);
}