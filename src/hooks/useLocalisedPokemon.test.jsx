// AI-assisted - see AI-USAGE.md #30

import { act, renderHook } from "@testing-library/react";
import { I18nextProvider } from "react-i18next";
import { afterEach, describe, expect, test, vi } from "vitest";
import i18n from "../i18n";
import { useLocalisedPokemon } from "./useLocalisedPokemon";

const { resourceTables } = vi.hoisted(() => ({ resourceTables: {} }));

vi.mock("./useResourceNames", () => ({
    useResourceNames: (resource) => resourceTables[resource] ?? null,
}));

const names = (en, fr, ja) => [
    { name: en, language: { name: "en" } },
    ...(fr ? [{ name: fr, language: { name: "fr" } }] : []),
    ...(ja ? [{ name: ja, language: { name: "ja-hrkt" } }] : []),
];

const pokemon = {
    name: "pikachu",
    names: names("Pikachu", "Pikachu FR", "ピカチュウ"),
    types: ["electric"],
    abilities: [{ name: "static", isHidden: false }],
    eggGroups: ["field"],
    moves: [{ name: "thunder-shock", details: [] }],
    descriptions: names("An electric mouse.", "Une souris électrique.", "でんきネズミ。"),
    description: "An electric mouse.",
};

function wrapper({ children }) {
    return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
}

describe("useLocalisedPokemon", () => {
    afterEach(async () => {
        await act(async () => i18n.changeLanguage("en"));
    });

    test("uses selected-language API names and Pokédex text", async () => {
        resourceTables.type = new Map([["electric", names("Electric", "Électrik")]]);
        resourceTables.ability = new Map([["static", names("Static", "Statik")]]);
        resourceTables["egg-group"] = new Map([["field", names("Field", "Terrestre")]]);
        resourceTables.move = new Map([["thunder-shock", names("Thunder Shock", "Éclair")]]);

        await act(async () => i18n.changeLanguage("fr"));
        const { result } = renderHook(() => useLocalisedPokemon(pokemon), { wrapper });

        expect(result.current).toMatchObject({
            displayName: "Pikachu FR",
            types: [{ slug: "electric", label: "Électrik" }],
            abilities: [{ slug: "static", label: "Statik" }],
            eggGroups: [{ slug: "field", label: "Terrestre" }],
            moves: [{ name: "thunder-shock", label: "Éclair" }],
            description: "Une souris électrique.",
        });
    });

    test("falls back to English API text and readable slugs when translations are absent", async () => {
        resourceTables.type = new Map([["electric", names("Electric")]]);
        resourceTables.ability = new Map();
        resourceTables["egg-group"] = new Map();
        resourceTables.move = new Map();

        await act(async () => i18n.changeLanguage("fr"));
        const { result } = renderHook(
            () => useLocalisedPokemon({ ...pokemon, names: names("Pikachu"), descriptions: names("English description.") }),
            { wrapper },
        );

        expect(result.current.displayName).toBe("Pikachu");
        expect(result.current.types[0].label).toBe("Electric");
        expect(result.current.abilities[0].label).toBe("Static");
        expect(result.current.eggGroups[0].label).toBe("Field");
        expect(result.current.moves[0].label).toBe("Thunder Shock");
        expect(result.current.description).toBe("English description.");
    });

    test("matches Japanese API names with PokeAPI's lowercase ja-hrkt code", async () => {
        resourceTables.type = new Map([["grass", names("Grass", null, "くさ")]]);
        resourceTables.ability = new Map([["overgrow", names("Overgrow", null, "しんりょく")]]);
        resourceTables["egg-group"] = new Map([["plant", names("Grass", null, "しょくぶつ")]]);
        resourceTables.move = new Map();

        await act(async () => i18n.changeLanguage("ja"));
        const { result } = renderHook(
            () => useLocalisedPokemon({
                ...pokemon,
                names: names("Bulbasaur", null, "フシギダネ"),
                types: ["grass"],
                abilities: [{ name: "overgrow", isHidden: false }],
                eggGroups: ["plant"],
                moves: [],
                descriptions: names("Seed Pokémon.", null, "たねポケモン。"),
            }),
            { wrapper },
        );

        expect(result.current.displayName).toBe("フシギダネ");
        expect(result.current.types[0].label).toBe("くさ");
        expect(result.current.abilities[0].label).toBe("しんりょく");
        expect(result.current.abilities[0].isHidden).toBe(false);
        expect(result.current.eggGroups[0].label).toBe("しょくぶつ");
        expect(result.current.description).toBe("たねポケモン。");
    });
});
