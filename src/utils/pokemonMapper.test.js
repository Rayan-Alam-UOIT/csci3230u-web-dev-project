// AI-assisted - see AI-USAGE.md #30

import { describe, expect, test } from "vitest";
import { fromGraphqlDetail, toEvolutionChain, toPokemon } from "./pokemonMapper";

describe("localized Pokémon data mapping", () => {
    test("retains cleaned Pokédex descriptions for supported languages", () => {
        const pokemon = toPokemon(
            {
                id: 25,
                name: "pikachu",
                types: [],
                abilities: [
                    { ability: { name: "static" }, is_hidden: false },
                    { ability: { name: "lightning-rod" }, is_hidden: true },
                ],
                stats: [],
                moves: [],
                sprites: {},
                height: 4,
                weight: 60,
            },
            {
                names: [
                    { name: "フシギダネ", language: { name: "ja-hrkt" } },
                ],
                generation: { name: "generation-i" },
                is_legendary: false,
                is_mythical: false,
                egg_groups: [],
                flavor_text_entries: [
                    { flavor_text: "Un Pokémon électrique.", language: { name: "fr" } },
                    { flavor_text: "An electric\nmouse.", language: { name: "en" } },
                    { flavor_text: "たねポケモン。", language: { name: "ja-hrkt" } },
                    { flavor_text: "ignored", language: { name: "de" } },
                ],
            },
        );

        expect(pokemon.descriptions).toEqual([
            { name: "Un Pokémon électrique.", language: { name: "fr" } },
            { name: "An electric mouse.", language: { name: "en" } },
            { name: "たねポケモン。", language: { name: "ja-hrkt" } },
        ]);
        expect(pokemon.names[0].name).toBe("フシギダネ");
        expect(pokemon.description).toBe("An electric mouse.");
        expect(pokemon.abilities).toEqual([
            { name: "static", isHidden: false },
            { name: "lightning-rod", isHidden: true },
        ]);
    });

    test("retains hidden-ability classification from GraphQL detail data", () => {
        const pokemon = fromGraphqlDetail({
            id: 25,
            name: "pikachu",
            height: 4,
            weight: 60,
            pokemontypes: [],
            pokemonabilities: [
                { ability: { name: "static" }, is_hidden: false },
                { ability: { name: "lightning-rod" }, is_hidden: true },
            ],
            pokemonstats: [],
            pokemonsprites: [],
            pokemonmoves: [],
            pokemonspecy: {
                generation: { name: "generation-i" },
                is_legendary: false,
                is_mythical: false,
                pokemonspeciesnames: [],
                pokemonspeciesflavortexts: [],
                pokemonegggroups: [],
            },
        });

        expect(pokemon.abilities).toEqual([
            { name: "static", isHidden: false },
            { name: "lightning-rod", isHidden: true },
        ]);
    });

    test("attaches translated species names throughout an evolution chain", () => {
        const chain = toEvolutionChain(
            {
                species: { name: "pichu", url: "https://pokeapi.co/api/v2/pokemon-species/172/" },
                evolution_details: [],
                evolves_to: [{
                    species: { name: "pikachu", url: "https://pokeapi.co/api/v2/pokemon-species/25/" },
                    evolution_details: [],
                    evolves_to: [],
                }],
            },
            new Map([
                ["pichu", [{ name: "ピチュー", language: { name: "ja-hrkt" } }]],
                ["pikachu", [{ name: "ピカチュウ", language: { name: "ja-hrkt" } }]],
            ]),
        );

        expect(chain.names[0].name).toBe("ピチュー");
        expect(chain.evolvesTo[0].names[0].name).toBe("ピカチュウ");
    });
});
