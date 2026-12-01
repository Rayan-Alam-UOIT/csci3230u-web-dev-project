import PokemonCard from "./PokemonCard";
import { useResourceLabel } from "../hooks/useResourceNames";

function PokemonGrid({ pokemon, onToggleFavourite, navigationIds }) {
   const typeLabel = useResourceLabel("type");

   return (
      <ul className="card-grid">
         {/* AI-assisted - see AI-USAGE.md #20 */}
         {pokemon.map((item, index) => (
            <PokemonCard
               key={item.id}
               pokemon={item}
               index={index}
               // AI-assisted - see AI-USAGE.md #10
               onToggleFavourite={onToggleFavourite}
               navigationIds={navigationIds}
               typeLabel={typeLabel}
            />
         ))}
      </ul>
   );
}

export default PokemonGrid;
