// AI-assisted - see AI-USAGE.md #<10, 21, 34>

import { Link, useLocation } from "react-router-dom";
import { useLocalisedName } from "../hooks/useLocalisedName";
import { useTranslation } from "react-i18next";
import { prettifySlug } from "../utils/localisation";

function PokemonCard({
   pokemon,
   onToggleFavourite,
   navigationIds,
   index = 0,
   typeLabel = prettifySlug,
}) {
   const { t } = useTranslation();
   const location = useLocation();

   const formattedName =
      pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1);
   const displayName = useLocalisedName(pokemon) || formattedName;

   const { types, is_legendary, is_mythical } = pokemon;

   return (
      <li className="card">
         <div className="card-image">
            <Link
               className="card-detail-link"
               to={`/pokemon/${pokemon.id}`}
               state={{ from: location.pathname, navigationIds }}
            >
               {/* AI-assisted - see AI-USAGE.md #20 */}
               <img
                  src={pokemon.artwork.default}
                  alt={displayName}
                  width={475}
                  height={475}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  decoding="async"
               />
            </Link>
         </div>

         <div className="card-info">
            <div className="card-info-top">
               <Link
                  className="card-detail-link card-link"
                  to={`/pokemon/${pokemon.id}`}
                  state={{ from: location.pathname, navigationIds }}
               >
                  <h2 className="card-name">
                     <span className="dex-number">
                        #{String(pokemon.id).padStart(3, "0")}
                     </span>{" "}
                     {displayName}
                  </h2>
               </Link>

               <label className="fav">
                  <input
                     type="checkbox"
                     name="favourite"
                     aria-label={t("detail.favouriteAria", { name: displayName })}
                     checked={pokemon.is_favourite}
                     onChange={() => onToggleFavourite?.(pokemon.id)}
                  />

                  <svg
                     className="fav-heart-outline"
                     viewBox="0 0 24 24"
                     aria-hidden="true"
                     fill="none"
                     stroke="currentColor"
                     strokeWidth="2"
                     strokeLinecap="round"
                     strokeLinejoin="round"
                  >
                     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                  </svg>

                  <svg
                     className="fav-heart-solid"
                     viewBox="0 0 24 24"
                     aria-hidden="true"
                     fill="currentColor"
                  >
                     <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                  </svg>
               </label>
            </div>

            <div className="card-info-bottom">
               <div className="card-types">
                  {types.map((type) => (
                     <span key={type} className={`type type-${type}`}>
                        {" "}
                        {typeLabel(type).toUpperCase()}{" "}
                     </span>
                  ))}
               </div>

               <div className="card-status">
                  {is_legendary && (
                     <span className="status-badge status-legendary">
                        {t("filters.categories.legendary").toUpperCase()}
                     </span>
                  )}

                  {is_mythical && (
                     <span className="status-badge status-mythical">
                        {t("filters.categories.mythical").toUpperCase()}
                     </span>
                  )}
               </div>
            </div>
         </div>
      </li>
   );
}

export default PokemonCard;
