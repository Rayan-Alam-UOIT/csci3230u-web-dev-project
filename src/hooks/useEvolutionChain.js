// AI-assisted - see AI-USAGE.md #<9, 15, 30>

import { useEffect, useState } from "react";
import { POKEAPI_BASE_URL } from "../constants/dataUrl";
import { toEvolutionChain } from "../utils/pokemonMapper";

function getSpeciesNodes(node, nodes = []) {
  nodes.push(node);
  node.evolves_to?.forEach((child) => getSpeciesNodes(child, nodes));
  return nodes;
}

export function useEvolutionChain(speciesId) {

  const [result, setResult] = useState({
    speciesId: null,
    chain: null,
    error: false,
  });

  useEffect(() => {
    if (!speciesId) return;

    const controller = new AbortController();

    async function loadEvolutions() {

      try {
        const speciesResponse = await fetch(
          `${POKEAPI_BASE_URL}/pokemon-species/${speciesId}/`,
          { signal: controller.signal }
        );

        if (!speciesResponse.ok) throw new Error("Species request failed");

        const species = await speciesResponse.json();

        const chainResponse = await fetch(
          species.evolution_chain.url,
          { signal: controller.signal }
        );

        if (!chainResponse.ok) throw new Error("Evolution request failed");

        const data = await chainResponse.json();
        const namesBySpecies = new Map();
        namesBySpecies.set(species.name, species.names ?? []);
        const speciesNodes = getSpeciesNodes(data.chain);

        await Promise.all(speciesNodes
          .filter(({ species: chainSpecies }) => chainSpecies.name !== species.name)
          .map(async ({ species: chainSpecies }) => {
          try {
            const response = await fetch(chainSpecies.url, { signal: controller.signal });
            if (!response.ok) throw new Error(`Species request failed: ${response.status}`);
            const speciesData = await response.json();
            namesBySpecies.set(chainSpecies.name, speciesData.names ?? []);
          } catch (error) {
            if (!controller.signal.aborted) {
              console.warn(`Unable to load localized name for ${chainSpecies.name}`, error);
            }
          }
          }));

        if (controller.signal.aborted) return;

        setResult({
          speciesId,
          chain: toEvolutionChain(data.chain, namesBySpecies),
          error: false,
        });
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("Failed to load evolution chain", error);
          setResult({
            speciesId,
            chain: null,
            error: true,
          });
        }
      }
    }

    loadEvolutions();

    return () => controller.abort();
  }, [speciesId]);

  if (!speciesId) {
    return { chain: null, status: "idle" };
  }

  if (result.speciesId !== speciesId) {
    return { chain: null, status: "loading" };
  }

  if (result.error) {
    return { chain: null, status: "error" };
  }

  return { chain: result.chain, status: "ok" };
}