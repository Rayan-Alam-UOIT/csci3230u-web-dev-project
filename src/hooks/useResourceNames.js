// AI-assisted - see AI-USAGE.md #<28, 29>

import { useCallback, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { graphqlRequest } from "../utils/graphqlClient";
import { getLocalised, prettifySlug } from "../utils/localisation"

const cache = new Map();

function loadNames(resource) {
    if (!cache.has(resource)) {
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
        cache.set(
            resource,
            graphqlRequest(query, {}).then(
                (data) => new Map(data[resource].map((r) => [r.name, r[`${resource}names`]])),
            ).catch((err) => { cache.delete(resource); throw err; }),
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