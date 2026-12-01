// AI-assisted - see AI-USAGE.md #28

import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { usePokemonDetail } from "./usePokemonDetail";
import { useResourceNames } from "./useResourceNames";
import { getLocalised, prettifySlug } from "../utils/pokemonUtils";

export function useLocalisedPokemon(id) {
    const { i18n } = useTranslation();
    const lang = i18n.resolvedLanguage;
    const pokemon = usePokemonDetail(id);
    const typeNames = useResourceNames("type");
    const abilityNames = useResourceNames("ability");
    const moveNames = useResourceNames("move");

    return useMemo(() => {
        if (!pokemon) return null;
        const label = (table, slug) =>
            getLocalised(table?.get(slug), lang) ?? prettifySlug(slug);

        return {
            ...pokemon,
            displayName: getLocalised(pokemon.names, lang) ?? prettifySlug(pokemon.name),
            types: pokemon.types.map((slug) => ({ slug, label: label(typeNames, slug) })),
            abilities: pokemon.abilities.map((slug) => ({ slug, label: label(abilityNames, slug) })),
            moves: pokemon.moves.map((m) => ({ ...m, label: label(moveNames, m.name) })),
        };
    }, [pokemon, lang, typeNames, abilityNames, moveNames]);
}