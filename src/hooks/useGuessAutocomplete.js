// AI-assisted - see AI-USAGE.md #<3, 35>

import { useMemo, useState } from "react";
import { MAX_SUGGESTIONS } from "../constants/gameConstants";
import { normalize } from "../utils/pokemonUtils";

export function useGuessAutocomplete({
   allNames,
   guesses,
   disabled,
   onSubmit,
}) {
   const [guess, setGuess] = useState("");
   const [activeIndex, setActiveIndex] = useState(-1);
   const [showSuggestions, setShowSuggestions] = useState(false);

   const suggestions = useMemo(() => {
      const query = normalize(guess);
      if (!query) return [];
      const guessed = new Set(guesses.map((g) => normalize(g.value ?? g.text)));
      const available = allNames.filter(
         (pokemon) => !guessed.has(normalize(pokemon.value)),
      );
      const starts = available.filter((pokemon) =>
         normalize(pokemon.label).startsWith(query),
      );
      const contains = available.filter(
         (pokemon) =>
            !normalize(pokemon.label).startsWith(query) &&
            normalize(pokemon.label).includes(query),
      );
      return [...starts, ...contains].slice(0, MAX_SUGGESTIONS);
   }, [guess, guesses, allNames]);

   const normalizedGuess = normalize(guess);
   const matchedName = normalizedGuess
      ? allNames.find(
           (pokemon) =>
              normalize(pokemon.label) === normalizedGuess ||
              normalize(pokemon.value) === normalizedGuess,
        )
      : undefined;
   const alreadyGuessed = matchedName
      ? guesses.some(
           (g) => normalize(g.value ?? g.text) === normalize(matchedName.value),
        )
      : false;
   const canGuess =
      !alreadyGuessed &&
      guess.trim() !== "" &&
      (allNames.length === 0 || Boolean(matchedName));
   const listOpen = showSuggestions && suggestions.length > 0 && !disabled;

   function reset() {
      setGuess("");
      setActiveIndex(-1);
      setShowSuggestions(false);
   }

   function handleChange(value) {
      setGuess(value);
      setActiveIndex(-1);
      setShowSuggestions(true);
   }

   function hideSuggestions() {
      setShowSuggestions(false);
   }

   function chooseSuggestion(pokemon) {
      setGuess(pokemon.label);
      setActiveIndex(-1);
      setShowSuggestions(false);
   }

   function handleKeyDown(event) {
      if (!listOpen) return;
      if (event.key === "ArrowDown") {
         event.preventDefault();
         setActiveIndex((i) => (i + 1) % suggestions.length);
      } else if (event.key === "ArrowUp") {
         event.preventDefault();
         setActiveIndex((i) => (i <= 0 ? suggestions.length - 1 : i - 1));
      } else if (event.key === "Escape") {
         setShowSuggestions(false);
         setActiveIndex(-1);
      }
   }

   function handleSubmit(event) {
      event.preventDefault();

      if (listOpen && activeIndex >= 0) {
         chooseSuggestion(suggestions[activeIndex]);
         return;
      }

      if (!canGuess || disabled) return;
      const pokemon = matchedName ?? {
         value: guess.trim(),
         label: guess.trim(),
      };

      onSubmit(pokemon.value, pokemon.label);
      reset();
   }

   return {
      guess,
      suggestions,
      activeIndex,
      canGuess,
      listOpen,
      reset,
      handleChange,
      hideSuggestions,
      chooseSuggestion,
      handleKeyDown,
      handleSubmit,
   };
}
