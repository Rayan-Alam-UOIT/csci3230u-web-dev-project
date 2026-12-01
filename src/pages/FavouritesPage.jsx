// AI-assisted - see AI-USAGE.md #<10, 31>

import DataStatus from "../components/DataStatus";
import FilterPanel from "../components/FilterPanel";
import Pagination from "../components/Pagination";
import PokemonGrid from "../components/PokemonGrid";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useFavouritePokemon } from "../hooks/useFavouritePokemon";
import { usePokemonBrowser } from "../hooks/usePokemonBrowser";
import { useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

function FavouritesPage({ searchQuery = "", onSearchChange }) {
   const { page: pageParam } = useParams();
   const navigate = useNavigate();
   const routePage = Math.max(1, Number(pageParam) || 1);

   const goToPage = useCallback(
      (page) =>
         navigate(
            page === 1 ? "/favourites" : `/favourites/page/${page}`
         ),
      [navigate],
   );

   const { t } = useTranslation();

   useDocumentTitle(t("favourites.documentTitle"));

   const { favourites, toggleFavourite, status, retry } = useFavouritePokemon();

   const { filters, page, totalPages, pageItems, resultCount } =
      usePokemonBrowser(favourites, searchQuery, onSearchChange, {
         page: routePage,
         onPageChange: goToPage,
      });

   const favouritePokemon = pageItems.map((item) => ({
      ...item,
      is_favourite: true,
   }));

   if (status !== "ok") {
      return (
         <div className="page container">
            <DataStatus status={status} onRetry={retry} />
         </div>
      );
   }

   const hasFavourites = favourites.length > 0;
   const hasResults = resultCount > 0;

   return (
      <div className="page container">
         <h1 className="page-title">{t("favourites.title")}</h1>

         {hasFavourites && <FilterPanel filters={filters} />}

         <h2 className="results-heading">
            {resultCount === favourites.length
            ? t("favourites.results", { count: favourites.length })
               : t("favourites.resultsFiltered", {
                  resultCount,
                  count: favourites.length,
               })}
         </h2>

         {!hasFavourites ? (
            <section
               className="empty-state-area"
               aria-label={t("favourites.emptyAria")}
            >
               <p>{t("favourites.empty")}</p>
            </section>
         ) : !hasResults ? (
            <section
               className="empty-state-area"
               aria-label={t("favourites.noMatchAria")}
            >
               <p>{t("browse.empty")}</p>
            </section>
         ) : (
            <>
               <PokemonGrid
                  pokemon={favouritePokemon}
                  onToggleFavourite={toggleFavourite}
                  navigationIds={favourites.map(({ id }) => id)}
               />

               <Pagination
                  key={page}
                  page={page}
                  totalPages={totalPages}
                  onPageChange={goToPage}
               />
            </>
         )}
      </div>
   );
}

export default FavouritesPage;
