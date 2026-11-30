// AI-assisted - see AI-USAGE.md #<28, 29>

import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { POKEAPI_BASE_URL, REST_BATCH_SIZE } from "../constants/dataUrl";
import { fetchJson } from "../utils/fetchJson"
import { graphqlRequest } from "../utils/graphqlClient";
import { getLocalised, prettifySlug } from "../utils/localisation"

const cache = new Map();

async function loadViaGraphql(resource) {
    const query = `
        query {
            ${resource} {
                name
                ${resource}names(where: { language: { name: { _in: ["en","fr","ja","ja-Hrkt"] } } }) {
                    name
                    language { name }
                }
            }
        }`;
    const data = await graphqlRequest(query, {});

    return new Map(
        data[resource].map((r) => [r.name, r[`${resource}names`]])
    );
}

async function loadViaRest(resource) {
    const table = new Map();
    let next = `${POKEAPI_BASE_URL}/${resource}?limit=1000`;

    while (next) {
        const { results, next: nextPage } = await fetchJson(next);

        for (let i = 0; i < results.length; i += REST_BATCH_SIZE) {
            const batch = results.slice(i, i + REST_BATCH_SIZE);

            const entries = await Promise.all(
                batch.map(async ({ name, url }) => {
                    const data = await fetchJson(url);

                    const names = (data.names ?? []).filter(
                        (entry) => ["en", "fr", "ja", "ja-Hrkt"].includes(
                            entry.language.name
                        )
                    );
                    return [name, names];
                })
            );
            for (const [name, names] of entries) {
                table.set(name, names);
            }
        }
        next = nextPage;
    }
    return table;
}

async function fetchNames(resource) {
    try {
        return await loadViaGraphql(resource);
    } catch (graphqlError) {
        console.warn(
            `GraphQL ${resource} names failed, falling back to REST`,
            graphqlError
        );
    }

    return loadViaRest(resource);
}

function loadNames(resource) {
    if (!cache.has(resource)) {
        cache.set(
            resource,
            fetchNames(resource).catch((err) => {
                cache.delete(resource);
                throw err;
            })
        );
    }
    return cache.get(resource);
}

export function useResourceNames(resource) {
    const [table, setTable] = useState(null);
    useEffect(() => {
        let cancelled = false;
        loadNames(resource).then((t) => !cancelled && setTable(t)).catch(console.warn);
        return () => { cancelled = true; };
    }, [resource]);
    return table;
}

export function useResourceLabel(resource) {
    const { i18n } = useTranslation();
    const lang = i18n.resolvedLanguage;
    const table = useResourceNames(resource);

    return useCallback(
        (slug) => getLocalised(table?.get(slug), lang) ?? prettifySlug(slug),
        [table, lang],
    );
}