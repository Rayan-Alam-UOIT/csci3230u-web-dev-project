// AI-assisted - see AI-USAGE.md #<18, 21, 30, 31>

import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import DataStatus from "../components/DataStatus";
import { BASE_STAT_ROWS, SPRITE_GROUPS, SPRITE_VARIANTS } from "../constants/detailConstants";
import { useCry } from "../hooks/useCry";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useFavourites } from "../hooks/useFavourites";
import { useLocalisedPokemon } from "../hooks/useLocalisedPokemon";
import { useMoveTypes } from "../hooks/useMoveTypes";
import { usePokemonNavigation } from "../hooks/usePokemonNavigation";
import { useResourceLabel } from "../hooks/useResourceNames";
import { titleCase } from "../utils/pokemonUtils";
import EvolutionChain from "../components/EvolutionChain";
import { useLayoutEffect, useMemo, useState } from "react";
import {
   MOVE_METHOD_ORDER,
   getVersionGroups,
   groupMovesByMethod,
} from "../utils/moveUtils";

function DetailPage() {
   const { t, i18n } = useTranslation();
   useDocumentTitle(t("detail.documentTitle"));
   const { id } = useParams();
   const location = useLocation(); // AI-assisted
   const navigate = useNavigate();

   const { pokemon: pokemonData, previousPokemon, nextPokemon, status, retry } =
      usePokemonNavigation(id, location.state?.navigationIds); // AI-assisted
   const scrollY = location.state?.scrollY;
   useLayoutEffect(() => {
      if (status === "ok" && typeof scrollY === "number") {
         window.scrollTo(0, scrollY);
      }
   }, [id, scrollY, status]);

   const navigateToPokemon = (event, pokemonId) => {
      if (
         event.defaultPrevented ||
         event.button !== 0 ||
         event.metaKey ||
         event.ctrlKey ||
         event.shiftKey ||
         event.altKey
      ) {
         return;
      }

      event.preventDefault();
      navigate(`/pokemon/${pokemonId}`, {
         state: { ...location.state, scrollY: window.scrollY },
      });
   };

   const pokemon = useLocalisedPokemon(pokemonData);
   const { isFavourite, toggleFavourite } = useFavourites();
   const { play: playCry, isPlaying, fillRef } = useCry(pokemon?.cryUrl);
   const typeLabel = useResourceLabel("type");

   const origin = location.state?.from ?? "/";
   const originLabel = origin.startsWith("/favourites")
      ? t("nav.favourites")
      : t("nav.pokemon");

   const {
      moveTypes,
      status: moveStatus,
      retry: retryMoves,
   } = useMoveTypes(pokemon?.moves);

   const [showAllMoves, setShowAllMoves] = useState(false);
   const [selectedVersion, setSelectedVersion] = useState(null);

   const versionGroups = useMemo(
      () => getVersionGroups(pokemon?.moves ?? []),
      [pokemon],
   );
   const activeVersion = versionGroups.includes(selectedVersion)
      ? selectedVersion
      : versionGroups.at(-1);

   const groupedMoves = useMemo(
      () => groupMovesByMethod(pokemon?.moves ?? [], activeVersion),
      [pokemon, activeVersion],
   );

   const [prevId, setPrevId] = useState(id);
   if (id !== prevId) {
      setPrevId(id);
      setShowAllMoves(false);
   }

   if (status === "notFound") {
      return (
         <div className="page container">
            <nav>
               <Link to={origin} className="back-button">
                  ‹ &nbsp; {t("detail.backTo", { destination: originLabel })}
               </Link>
            </nav>
            <section className="empty-state-area" role="alert">
               <p>{t("detail.notFound")}</p>
            </section>
         </div>
      );
   }

   if (status !== "ok") {
      return (
         <div className="page container">
            <DataStatus status={status} onRetry={retry} />
         </div>
      );
   }

   const formattedName = pokemon.displayName;

   const { types, is_legendary, is_mythical, stats, artwork } =
      pokemon;

   const availableSpriteGroups = SPRITE_GROUPS.map(({ key }) => {
      const source = pokemon.spriteSets?.[key] ?? (key === "blackWhiteAnimated" ? pokemon.sprites : null);

      return {
         key,
         label: key === "crystalAnimated"
            ? t("detail.versionGroups.crystal")
            : t(`detail.spriteGroups.${key}`),
         sprites: SPRITE_VARIANTS.flatMap(({ key: variant }) =>
            source?.[variant]
               ? [{
                  key: variant,
                  label: t(`detail.spriteVariants.${variant}`),
                  src: source[variant],
               }]
               : []
         ),
      };
   }).filter(({ sprites }) => sprites.length > 0);
   const hasSprites = availableSpriteGroups.length > 0;
   const hasCry = Boolean(pokemon.cryUrl);

   const MOVE_LIMIT = 12;

const methodsWithMoves = MOVE_METHOD_ORDER.filter(
   (m) => groupedMoves[m]?.length,
);
const totalMoves = methodsWithMoves.reduce(
   (sum, m) => sum + groupedMoves[m].length,
   0,
);

let initialLimit = showAllMoves ? Infinity : MOVE_LIMIT;
const { visibleGroups } = methodsWithMoves.reduce(
   (acc, method) => {
      const list = groupedMoves[method];
      const shown = list.slice(0, acc.remaining);

      if (shown.length > 0) {
         acc.visibleGroups.push({ method, list, shown });
      }
      acc.remaining -= shown.length;
      return acc;
   },
   { visibleGroups: [], remaining: initialLimit}
)

   const regularAbilities = pokemon.abilities.filter(({ isHidden }) => !isHidden);
   const hiddenAbilities = pokemon.abilities.filter(({ isHidden }) => isHidden);
   const eggGroups = pokemon.eggGroups.map(({ label }) => label).join(" / ");
   const formatMeasure = new Intl.NumberFormat(i18n.resolvedLanguage, {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
   });

   return (
      <div className="page container">
         <nav>
            <Link to={origin} className="back-button">
                  <svg
                     viewBox="0 0 24 24"
                     aria-hidden="true"
                     fill="none"
                     stroke="currentColor"
                     strokeWidth="2.5"
                     strokeLinecap="round"
                     strokeLinejoin="round"
                  >
                     <path d="M19 12H5" />
                     <path d="m12 19-7-7 7-7" />
                  </svg>
                  {t("detail.backTo", { destination: originLabel })}
               </Link>
         </nav>

         <ul className="card-list">
            <li className="head">
               <div className="head-image">
                  <img
                     id="pokemon-img"
                     src={artwork.default}
                     alt={formattedName}
                  />
               </div>

               <div className="head-info">
                  <div className="head-title-row">
                     <h1 className="head-name">
                        <span className="dex-number">
                           #{String(pokemon.id).padStart(3, "0")}
                        </span>{" "}
                        {formattedName}
                     </h1>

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

                  <div className="card-row">
                     {types.map(({ slug, label }) => (
                        <span
                           key={slug}
                           className={`card-value type type-${slug}`}
                        >
                           {" "}{label}{" "}
                        </span>
                     ))}

                     <label className="fav">
                        <input
                           type="checkbox"
                           aria-label={t("detail.favouriteAria", { name: formattedName })}
                           checked={isFavourite(pokemon.id)}
                           onChange={() => toggleFavourite(pokemon.id)}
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

                     <span>{t("detail.favourite")}</span>
                  </div>

                  <div className="head-stats">
                     <span className="card-label">{t("detail.height")}:</span>
                     <span className="card-value">
                        {formatMeasure.format(pokemon.heightM)} m
                     </span>

                     <span className="card-label">{t("detail.weight")}:</span>
                     <span className="card-value">
                        {formatMeasure.format(pokemon.weightKg)} kg
                     </span>

                     <span className="card-label">{t("detail.abilities")}:</span>
                     <div className="card-value ability-groups">
                        <div className="ability-group">
                           <ul className="ability-list" role="list">
                              {regularAbilities.map(({ slug, label }, index) => (
                                 <li key={slug}>
                                    {index > 0 && <span aria-hidden="true">, </span>}
                                    {label}
                                 </li>
                              ))}
                           </ul>
                        </div>
                        {hiddenAbilities.length > 0 && (
                           <div className="ability-group ability-group-hidden">
                              <span className="card-label">{t("detail.hiddenAbilities")}</span>
                              <ul className="ability-list" role="list">
                                 {hiddenAbilities.map(({ slug, label }, index) => (
                                    <li key={slug}>
                                       {index > 0 && <span aria-hidden="true">, </span>}
                                       {label}
                                    </li>
                                 ))}
                              </ul>
                           </div>
                        )}
                     </div>

                     <span className="card-label">{t("detail.eggGroup")}:</span>
                     <span className="card-value">{eggGroups}</span>
                  </div>
                  <div className="artwork-shiny-section">
                     <ul className="artwork-shiny-grid">
                        <li>
                           <button
                              type="button"
                              className="artwork-shiny-thumb-btn"
                              popoverTarget="artwork-shiny"
                           >
                              <img
                                 src={artwork.shiny}
                                 alt={t("detail.shinyArtwork", { name: formattedName })}
                                 className="artwork-shiny-thumb-img"
                              />
                           </button>

                           <img
                              popover="auto"
                              id="artwork-shiny"
                              className="artwork-shiny-lightbox"
                              src={artwork.shiny}
                              alt={t("detail.enlargedArtwork", { name: formattedName })}
                           />
                        </li>
                     </ul>
                  </div>
               </div>
            </li>

            <li className="pokedex-description">
               <h2>{t("detail.pokedexDescription")}</h2>
               <p>
                  {pokemon.description ?? t("detail.noDescription")}
               </p>
            </li>

            <EvolutionChain speciesId={pokemon.speciesId ?? pokemon.id} />
            
            <li className="body-wrapper">
               <ul className="body-list">
                  <li className="body stats-card">
                     <div className="card-row">
                        <span className="detail-type">{t("detail.baseStats")}</span>
                     </div>

                     <div className="base-stats-grid">
                        {BASE_STAT_ROWS.map(({ stat }) => (
                           <div className="stat-item" key={stat}>
                              <span className="stat-label">
                                 {t(`detail.stats.${stat.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase())}`)}
                              </span>
                              <span className="stat-value">{stats[stat]}</span>
                           </div>
                        ))}
                     </div>
                  </li>

                  <li className="body moves-card">
                     <div className="card-row">
                        <span className="detail-type">{t("detail.moves", { count: totalMoves })}</span>

                        {versionGroups.length > 0 && (
                           <select
                              id="moves-version"
                              name="version"
                              className="moves-version"
                              value={activeVersion}
                              onChange={(e) => setSelectedVersion(e.target.value)}
                              aria-label={t("detail.gameVersion")}
                           >
                              {versionGroups.map((group) => (
                                 <option key={group} value={group}>
                                    {t(`detail.versionGroups.${group}`, { defaultValue: titleCase(group) })}
                                 </option>
                              ))}
                           </select>
                        )}
                     </div>

                     {moveStatus === "loading" && (
                        <p role="status" aria-live="polite">
                           {t("detail.loadingMoveTypes")}
                        </p>
                     )}

                     {moveStatus === "error" && (
                        <p role="alert">
                           {t("detail.moveTypesError")}{" "}
                           <button type="button" onClick={retryMoves}>
                              {t("dataStatus.retry")}
                           </button>
                        </p>
                     )}

                     {visibleGroups.map(({ method, list, shown }) => (
                        <section key={method} className="moves-group">
                           <h3 className="moves-group-heading">
                              {t(`detail.moveMethods.${method}`)} ({list.length})
                           </h3>

                           <div className="moves-grid">
                              {shown.map((item) => (
                                 <div className="move-item" key={item.name}>
                                    <span className="move-name">
                                       {method === "level-up" && (
                                          <span className="move-level">
                                             {t("detail.level", { level: item.level })}
                                          </span>
                                       )}
                                       {item.label}
                                    </span>

                                    {moveTypes[item.name] ? (
                                       <span
                                          className={`card-value type type-${moveTypes[item.name]}`}
                                       >
                                          {typeLabel(moveTypes[item.name])}
                                       </span>
                                    ) : (
                                       <span className="move-type-fallback">
                                          {moveStatus === "loading" ? "…" : t("detail.unknown")}
                                       </span>
                                    )}
                                 </div>
                              ))}
                           </div>
                        </section>
                     ))}

                     {totalMoves === 0 && <p>{t("detail.noMoves")}</p>}

                     {totalMoves > MOVE_LIMIT && (
                        <button
                           type="button"
                           className="moves-toggle"
                           onClick={() => setShowAllMoves((prev) => !prev)}
                           aria-expanded={showAllMoves}
                        >
                           {showAllMoves
                              ? t("detail.showLess")
                              : t("detail.showAllMoves", { count: totalMoves })}
                        </button>
                     )}
                  </li>
               </ul>
            </li>
         </ul>

         <section className="sprites-section body" aria-labelledby="sprites-heading">
            <h2 id="sprites-heading" className="sprites-heading">
               {t("detail.spritesCry")}
            </h2>

            {!hasSprites && !hasCry && (
               <p className="empty-state-area">
                  {t("detail.noSpritesOrCry")}
               </p>
            )}

            {(hasSprites || hasCry) && (
               <div className="sprites-row">
                  {hasSprites ? (
                     <div className="sprite-groups">
                        {availableSpriteGroups.map((group) => (
                           <section
                              key={group.key}
                              className="sprite-group"
                              aria-labelledby={`sprite-group-${group.key}`}
                           >
                              <h3
                                 id={`sprite-group-${group.key}`}
                                 className="sprite-group-heading"
                              >
                                 {group.label}
                              </h3>

                              <ul className="sprites-list">
                                 {group.sprites.map(({ key, label, src }) => {
                                    const popoverId = `sprite-${pokemon.id}-${group.key}-${key}`;
                                    const spriteLabel = t("detail.spriteLabel", {
                                       name: formattedName,
                                       group: group.label,
                                       variant: label,
                                    });

                                    return (
                                       <li key={key} className="sprite-item">
                                          <button
                                             type="button"
                                             className="sprite-link"
                                             popoverTarget={popoverId}
                                             aria-label={t("detail.enlargeSprite", { label: spriteLabel })}
                                          >
                                             <img
                                                src={src}
                                                alt={spriteLabel}
                                                className="sprite-img"
                                                loading="lazy"
                                             />
                                          </button>
                                          <span className="sprite-label">{label}</span>

                                          <img
                                             popover="auto"
                                             id={popoverId}
                                             className="sprite-popover"
                                             src={src}
                                             alt={t("detail.enlargedSprite", { label: spriteLabel })}
                                          />
                                       </li>
                                    );
                                 })}
                              </ul>
                           </section>
                        ))}
                     </div>
                  ) : (
                     <p>{t("detail.noSprites")}</p>
                  )}

                  {hasCry && (
                     <div className="cry-player">
                        <button
                           type="button"
                           className={`play-sound ${isPlaying ? "playing" : ""}`}
                           onClick={playCry}
                           aria-label={t("detail.playCry", { name: formattedName })}
                        >

                           {isPlaying ? (
                              <svg
                                 viewBox="0 0 24 24"
                                 aria-hidden="true"
                                 fill="none"
                                 stroke="currentColor"
                                 strokeWidth="2.5"
                                 strokeLinecap="round"
                                 strokeLinejoin="round"
                              >
                                 <path d="M11 5 6 9H2v6h4l5 4V5Z" />
                                 <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                                 <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                              </svg>
                           ) : (
                              <svg
                                 viewBox="0 0 24 24"
                                 aria-hidden="true"
                                 fill="currentColor"
                              >
                                 <path d="M8 5.5a1 1 0 0 1 1.52-.85l10 6.5a1 1 0 0 1 0 1.7l-10 6.5A1 1 0 0 1 8 18.5v-13Z" />
                              </svg>
                           )}

                           <span>
                              {isPlaying
                                 ? t("detail.playingCry")
                                 : t("detail.playCryButton")}
                           </span>
                        </button>

                        <div className="cry-bar" aria-hidden="true">
                           <div className="cry-bar-fill" ref={fillRef} />
                        </div>
                     </div>
                  )}
               </div>
            )}
         </section>

         <nav className="details-nav">
            {previousPokemon && (
               <Link
                  to={`/pokemon/${previousPokemon.id}`}
                  className="nav-prev"
                  state={location.state}
                  onClick={(event) => navigateToPokemon(event, previousPokemon.id)}
               >
                  &larr; {t("detail.previousPokemon")}
               </Link>
            )}

            {nextPokemon && (
               <Link
                  to={`/pokemon/${nextPokemon.id}`}
                  className="nav-next"
                  state={location.state}
                  onClick={(event) => navigateToPokemon(event, nextPokemon.id)}
               >
                  {t("detail.nextPokemon")} &rarr;
               </Link>
            )}
         </nav>
      </div>
   );
}

export default DetailPage;
