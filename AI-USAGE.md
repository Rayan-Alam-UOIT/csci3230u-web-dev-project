## Log

### #1 - Setup vitest

- **Date:** 2026-11-05
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** free-tier Gemini (3.6 Thinking)
- **Files:** `vite.config.js` + `test/setup.js`
- **Prompt (verbatim):**

```
how can I use the vitest + react testing library for my project
```

- **What it produced & what I changed:** It found commands for me to run to setup vitest plus it gave me new code to add to the config file for testing and the setup.js code to auto-cleanup the DOM.

## Log

### #2 - Generate vitests for important logic

- **Date:** 2026-11-05
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** free-tier Cursor (Grok 4.7 Medium)
- **Files:** `src/components/**/*.test.jsx`
- **Prompt (verbatim):**

```
As you can see from my recent commit, I have started setting up vitest and the React testing library. I wanted to ask you what do you think are the most important components or logics that are the most core/important things to create tests for?
```

follow-up prompt:

```
Please implement the one interaction tests for each of the 4 components.
```

- **What it produced & what I changed:** It recommended testing 4 components and I asked it to make them. Those 4 being MultiSelect, Pagination, PokemonCard, and FilterPanel.
  What I kept was everything it produced. I added comments (got helped by Cursor auto-fill by accident.)

## Log

### #3 - Refactor the Game Page

- **Date:** 2026-11-08
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/pages/GamePage.jsx`
- **Prompt (verbatim):**

```
Hello

I have this attached React file for the Game page of my app

Currently, this one file has several constants, functions for both display as well as the game logic, and this file returns the actual Game Page too. Can we refactor this file into some constants and hooks files, while leaving in the file returning the actual Game Page?

Let me know if you have any questions!
```

- **What it produced & what I changed:** It produced seven files:

1. `Gamepage.jsx` - Reduced to simply the page component and the JSX with all our elements imported in.
2. `Gameconstants.js` - Holds the `GENERATION_NUMBERS`, `MAX_SUGGESTIONS`, `localStorage` keys, the round counts, the distractor count, the minimum Pokemon count, the data URL (`/data/sample.json`), and the artwork path, all previously in `Gamepage.jsx`.
3. `Pokemonutils.js` - Holds the helper functions that were in `Gamepage.jsx` including `normalize`, `capitalize`, `chooseRandomPokemon`, `shuffle`, `createSilhouetteRounds`, `createCluesRounds` and `generateClues`.
4. `Usepokemondata.js` - Holds the hook for fetching the Pokemon data. This fetch was previously in `Gamepage.jsx`.
5. `Usewhosthatpokemon.js` - Holds the hook for the `Who's That Pokemon` game logic.
6. `Usecluesgame.js` - Holds the hook for the `Pokemon Clues` game logic.
7. `Useguessautocomplete.js` - Holds the hook for the guess logic for `Pokemon Clues` including guess input, suggestions list, keyboard navigation, and submission.

I renamed the files to follow the appropriate casing (lower camel case) and placed them in the appropriate folders. I moved some of the helper functions in `pokemonUtils.js` to hook files so the code is easier to read (e.g., I moved the `createCluesRounds` and `generateClues` functons to `useCluesGame.js`). I realised I could change all the app pages to use the same `usePokemonData` hook for retrieving Pokemon data (all use the same data URL). So I changed `BrowsePage.js`, `DetailPage.js`, and `FavouritesPage.js` to use `usePokemonData` and moved the data URL to it's own constants file `dataURL.js`. I noticed across the three page files lots of very similar code (setting the document title, favourites, the Pokemon browser, etc.) as well as constants and functions defined in the three files that should be in their own constants and hook files. I made constant files including `browseConstants.js` (how many Pokemon to show on each page) and `detailConstants.js` (base stat categories and types of sprites shown) as well as hooks including `useDocumentTitle.js`, `useFavouritePokemon.js`, `usePokemonBrowser.js`, and `usePokemonNavigation.js` (navigating to previous and next Pokemon in the `Detail Page`). All of the app pages are now reduced to simply the page components and any shared logic is defined in constants and hooks that enable easy changes.

## Log

### #4 - Play Cry Hook

- **Date:** 2026-11-08
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/pages/DetailPage.jsx`
- **Prompt (verbatim):**

```
Hello

I have this attached DetailPage for my app

I would like to make the play cry audio code as a hook. Please provide that.
```

- **What it produced & what I changed:** It produced a file `Usecry.js`. The file is a hook for playing the audio of a selected Pokemon's cry, which was previously in the `DetailPage.js`. Claude produced also a list of changes to make to the `DetailPage.js` to support the new hook files (note it provided a list of changes to make, rather than simply the updated page file).
  I renamed the file to follow the appropriate casing (`useCry.js`) and placed it in the `hooks` folder. I implemented the changes Claude mentioned, which included updating the imports to include the hook and removing the large `useEffect` that previously had all the cry audio logic. The JSX did not have to be changed.

## Log

### #5 - Pokédex Descriptions and Evolution Chain

- **Date:** 2026-11-09
- **Member:** Rayan Alam
- **Tool / model:** free-tier ChatGPT (GPT-5.6 Luna)
- **Files:** `src/utils/pokemonMapper.js`, `src/pages/DetailPage.jsx`, `src/components/EvolutionChain.jsx`, and related CSS
- **Prompt (verbatim):**

```text
I want to improve the Pokémon Detail Page by adding Pokédex descriptions and an Evolution Chain section. The descriptions should come from PokéAPI species data, and the evolution chain should show how each Pokémon evolves. Can you help me implement these features while keeping the layout responsive and consistent with the existing design?
```

- **What it produced & what I changed:** ChatGPT helped with extracting and formatting English Pokédex descriptions from PokéAPI species data and displaying them on the Detail Page. It also assisted with the Evolution Chain section and its integration into the page. I adjusted the layout and styling to keep both sections visually consistent, preserved the original Pokémon artwork, and normalized description text to handle unusual capitalization and line breaks.

## Log

### #6 - Improve Base Stats and Moves Layout

- **Date:** 2026-11-09
- **Member:** Rayan Alam
- **Tool / model:** free-tier ChatGPT (GPT-5.6 Luna)
- **Files:** `src/pages/DetailPage.jsx` + Detail Page CSS
- **Prompt (verbatim):**

```
I want to improve the formatting of the Base Stats and Moves cards on the Pokémon Detail Page. The cards are currently too tall, and longer move names wrap awkwardly because of the column layout. Can we make both sections more compact, responsive, and easier to read while keeping the existing move-type colours?
```

- **What it produced & what I changed:** ChatGPT suggested replacing the existing grids with separate responsive layouts for Base Stats and Moves. It also identified unnecessary CSS padding contributing to the excessive card height. I implemented the new layouts and added a Show All / Show Less button to initially display only 12 moves. I adjusted the styling and fixed an issue where the `moves` variable was referenced before initialization, causing the Detail Page to render blank.

---

## Log

### #7 - Improve Pokémon Cry Player

- **Date:** 2026-11-09
- **Member:** Rayan Alam
- **Tool / model:** free-tier ChatGPT (GPT-5.6 Luna)
- **Files:** `src/pages/DetailPage.jsx` + Detail Page CSS
- **Prompt (verbatim):**

```
Could we slightly enhance the design of the Play Cry button on the Pokémon Detail Page? I want a cleaner button with an icon and a subtle audio progress indicator, while keeping the existing useCry hook and overall website styling.
```

- **What it produced & what I changed:** ChatGPT suggested a redesigned Play Cry button with a Font Awesome icon, a playing state, and a slimmer progress bar. I implemented the JSX and CSS changes while keeping the existing `useCry` functionality. I also removed the bouncing hover animation because I preferred a simpler hover effect with only a border colour change.

---

## Log

### #8 - Additions to Root

- **Date:** 2026-11-14
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `detail-styles.css`, `game-styles.css`, `global-styles.css`
- **Prompt (verbatim):**

```
Please help me turn my font sizes, colours, and other properties in my css files into root variables. Provide the updated root as well as what to change in each of my css files.
```

- **What it produced & what I changed:** It provided an updated `:root` for my `global-styles.css` which I replaced my original with. This new `:root` had new variables for text, background, and border colours; badge colours, font sizes, shapes, sizing, and transitions. Claude told me every rule in `detail-styles.css`, `game-styles.css`, `global-styles.css` to change to use our new root variables. After Claude's changes, I moved the filter CSS rules to it's own file (`filter-styles.css`) so that the `global-styles.css` is less cluttered and more easy to read. I re-organized the CSS rules across all the files so that the rules for each component are lumped together (e.g., all the CSS rules for the Game Picker Cards in the Game Page can be found under a comment `/* ---------- Game Picker Cards ---------- */` in `game-styles.css`). For `detail-styles.css`, I made new CSS rules for `artwork-shiny-...` for the official shiny Pokemon artwork used in the head. Before, both that artwork and the sprites at the bottom of the Detail Page used the same rules, which could cause issues long term if we want to change those rules for only one of them.

---

## Log

### #9 - Turning Evolution Chain into a Tree

- **Date:** 2026-11-15
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `useEvolutionChain.js`, `EvolutionChain.jsx`
- **Prompt (verbatim):**

```
So I have this js and JSX code here. And the code works well for the most part. For a Pokemon like Bulbasaur, it perfectly shows it's evolution line. However, they are other Pokemon, like for example Slowpoke, which can evolve into two separate Pokemon. And this current code does not capture that well. It displays it still as a line, as if Slowpoke -> Slowbro -> Slowking. How can we change this code to reflect this, while still keeping the structure for pokemon like Bulbasaur?
```

- **What it produced & what I changed:** It produced a new helper function (`buildTree`) for the `useEvolutionChain.js` hook that keeps the tree structure of some Pokemon's evolutions. Previously, the code would flatten a Pokemon's evolutions, so for Pokemon with branching evolutions, the sructure would be lost. It produced changes to `EvolutionChain.jsx` to follow the new structure of `useEvolutionChain.js`. In addition to the necessary changes to the JSX code to work with the new hook structure, Claude also changed `EvolutionChain.jsx` to have `EvolutionCard` and `EvolutionNode` be separate functions. I considered reversing that but I thought keeping it was for the best. Finally, Claude produced new CSS classes for the changes it made to JSX. While the code was no longer flattening the evolution list, Claude's code still did not display the Pokemon's evolution list correctly. For small screens, the evolution list would expand outside the box. I fixed this by changing the flex property of Claude's new classes (making `evolution-node`, `evolution-method`, and `evolution-branch` flexboxes). After this, there was still an issue for Pokemon with two or more evolutions, where it only shows the branching behaviour for the first two evolutions:
  E.g.,

   ```
    Eevee
     \/               \/
   Vaporeon        Jolteon
     \/               \/
   Flareon          Espeon
     \/               \/
     ...              ...
   ```

   I fixed this by making a new hook, `useMediaQuery.js`, so that for small screens, a copy of the child Pokemon is made for every two branching evolutions. So it's displayed on the screen like the following:

   ```
    Eevee
     \/               \/
   Vaporeon        Jolteon

    Eevee
     \/               \/
   Flareon          Espeon
   ```

---

## Log

### #10 - Carry Favourites Order into the Detail Page

- **Date:** 2026-11-15
- **Member:** Wingfung Hu
- **Tool / model:** free-tier ChatGPT (GPT-5.6 Luna)
- **Files:** `src/pages/FavouritesPage.jsx`, `src/components/PokemonGrid.jsx`, `src/components/PokemonCard.jsx`, `src/pages/DetailPage.jsx`, and `src/hooks/usePokemonNavigation.js`
- **Prompt (verbatim):**

```
Currently, when the user clicks the Detail Page from one of their Pokemon in Favourites, the next Pokemon button takes them to the next Pokemon in the entire Pokemon list. Rather, it should take them to the Detail Page for the next Pokemon in the Favourites list (and vice versa for the previous pokemon). How would you implement it?
```

- **What it produced & what I changed:** It suggested passing the favourites’ Pokémon IDs through the detail link state so the Detail Page could navigate within the favourites list. I implemented the changes in these files:
   1. `src/pages/FavouritesPage.jsx` - Passed the IDs of all favourite Pokémon to `PokemonGrid`.
   2. `src/components/PokemonGrid.jsx` - Accepted the `navigationIds` prop and passed it to each `PokemonCard`.
   3. `src/components/PokemonCard.jsx` - Included `navigationIds` and the originating pathname in the detail links’ router state.
   4. `src/pages/DetailPage.jsx` - Read `navigationIds` from the router state and passed them to `usePokemonNavigation`. The previous/next links preserve that state when navigating between detail pages.
   5. `src/hooks/usePokemonNavigation.js` - Used the provided IDs to find the previous and next Pokémon among the favourites. When no IDs are provided, it continues to navigate through the full Pokémon list.

---

## Log

### #11 - Sprites & Cry Section Layout

- **Date:** 2026-11-15
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/pages/DetailPage.jsx` + `detail-styles.css`
- **Prompt (verbatim):**

```
Currently the sprites layout on desktop for the Pokemon on the Detail Page leaves a gap and weird formatting if some Pokemon don't have a certain sprite, and some Pokemon don't have sprites at all. How can we fix the formatting and also the placement of the Play Cry button relative to the sprites? I don't want to mess anything up, so any new CSS should replace the old CSS instead of just being added at the bottom, but tell me which ones.
```

follow-up prompts:

```
The sprites look cleaner formatted now but the cry player needs to be formatted better for the new sprites.
```

```
I don't like the border top thing but I do like the Play Cry being underneath the sprites. The icon in Play Cry is too close to the text, and I want the Sprites & Cry text to be the same size as the Moves and Base Stats text.
```

```
If we were to put the sprites and cry into a card section the same way as the other ones like Description and Moves, would that be better?
```

- **What it produced & what I changed:** It explained that the gaps came from a fixed 2-column grid for the sprite groups and stretchy `flex: 1 1 0` sprite items, then gave replacement CSS rules so the groups wrap naturally and each sprite has a fixed width. A missing sprite or sprite group no longer leaves a hole. It moved the Play Cry player into its own row underneath the sprites, with the button and bar side by side. It also fixed the icon spacing (a desktop `gap: 0` override), matched the Sprites & Cry heading to the Base Stats and Moves headings, and suggested turning the section into a card by reusing the existing `.body` class. I tried a divider line above the cry player but removed it because I didn't like it. When the spacing between the sprites and the cry button didn't change, we found the base `.sprites-row` rule had lost its `display: flex`, so I restored it. I applied the card change by adding the `body` class to the sprites section in `DetailPage.jsx`.

---

## Log

### #12 - Evolution Chain Hover Fix and Branching Layout

- **Date:** 2026-11-15
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `detail-styles.css`
- **Prompt (verbatim):**

```
I want to focus on fixing the evolution tree design. First off, when hovering, a bit of the top of the evolution card gets cut off. Second, for Pokemon that can have several different evolutions like a branch instead of a single chain (Eevee for example), how can we format it better but keep the normal chain for normal evolutions?
```

follow-up prompts:

```
For Eevee's evolution branch or any with a lot of different things, it still looks like a linear evolution for some of the evolutions, is there any way around that or no?
```

```
I don't understand the black line thing, is it supposed to look like that? Also give me some other Pokemon to test how this looks.
```

- **What it produced & what I changed:** It explained that the hover cut-off was caused by `overflow-x: auto` on `.evolution-list` clipping the card's upward lift, and fixed it with vertical padding. For Pokémon with 4 or more branches (Eevee), it added CSS using `:has(> :nth-child(4))` so the branches form a 2-column grid on tablets and a 3-column grid on large screens, while normal chains keep the existing layout. When Eevee's grid still read like a chain, it removed the arrows, moved the evolution method above each card, and added a bracket line from the base card to the group. It also explained the bracket and gave options to soften or remove it, plus a list of Pokémon to test (Eevee, Tyrogue, Wurmple, Slowpoke, Charmander, Ditto). [Update this line with what you did with the bracket line, e.g. softened it with `--color-border-subtle` or removed it.] I confirmed that regular chains were unaffected.

---

## Log

### #13 - Organize Moves by Learn Method

- **Date:** 2026-11-15
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/utils/pokemonMapper.js`, `src/utils/moveUtils.js` (new), `src/pages/DetailPage.jsx`, `detail-styles.css`
- **Prompt (verbatim):**

```
If we wanted to take the moves and organize them by how they can be unlocked or whatever, is that possible with the PokeAPI?
```

follow-up prompts:

```
So what are the necessary changes so that we can visually categorize the moves?
```

```
Before clicking show more we should limit to showing 12 or however many we had showing before, because that's the whole purpose since there are too many moves. Also, clicking show more and then going to another Pokemon shows all the moves for them as well instead of resetting to show more.
```

- **What it produced & what I changed:** It confirmed PokéAPI includes `version_group_details` for each move (learn method, level and game), and that the data was being dropped when `pokemonMapper.js` reduced each move to `{ name, url }`. It gave me an updated mapper line that keeps those details, and a new `moveUtils.js` with the method order and labels (Level Up, TM / HM, Egg, Tutor), a game ordering so the newest game is the default, and helpers that group moves by game and method. In `DetailPage.jsx` it added a game dropdown, grouped move sections with "Lv. N" on level-up moves, and the supporting CSS. For my follow-up, it made the 12-move limit apply across all categories instead of per category, and reset "Show All" when navigating to another Pokémon. I implemented the changes and fixed two mistakes of my own: the mapper used `pokemon.moves` instead of `rawPokemon.moves`, and `useMemo` was missing from the React import in `DetailPage.jsx`. I kept the 12-move cap shared across categories.

---

## Log

### #14 - Hiding Search Bar on pages

- **Date:** 2026-11-17
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `Layout.jsx`, `App.jsx`
- **Prompt (verbatim):**

```
Hello

I have this Header component with a search bar

I want that on the Detail Page and Games Page, the search bar is not shown
```

- **What it produced & what I changed:** It provided an updated `Layout.jsx` that has a new boolean `hideSearch`, which is `true` if the current location is the Detail Page or the Games Page. `hideSearch` is passed into the `Header` component. I did NOT pass Claude `Header.jsx` so it was not able to provide an updated version of the component. However it did say what changes would have to be made. It said to include `showSearch` has a parameter in the `Header` component and to wrap the input around the `showSearch` boolean, both of which I did. One issue I noticed when running the updated app is that while the search bar is no longer shown on the Detail Page or Games Page, the magnifying glass icon to the left of the bar is still shown. I had to change the `Header.jsx` to wrap the entire `search` component around the `showSearch` boolean to remove the icon as well.

---

## Log

### #15

- **Date:** 2026-11-17
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Google Search AI
- **Files:** `src/hooks/useEvolutionChain.js`
- **Prompt (verbatim):**

   ```
   I just realized this use effect captures a lot more, how to fix this?:
   <The code in the file>
   ```

- **What it produced & what I changed:** It produced the code needed to fix the pylint issues. I copied them verbatim and tested that this hook works as intended still

---

## Log

### #16

- **Date:** 2026-11-17
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Google Search AI
- **Files:** `src/hooks/useMediaQuery.js`
- **Prompt (verbatim):**

   ```
   <after log #15>
   Am I doing it right for this?:
   <The code in the function>
   ```

- **What it produced & what I changed:** It produced the code needed to fix the pylint issues. I copied them verbatim and tested that this hook works as intended still

---

## Log

### #17

- **Date:** 2026-11-17
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Google Search AI
- **Files:** `src/hooks/useMoveTypes.js`
- **Prompt (verbatim):**

   ```
   <after log #16>
   Please fix the synch set method pylint error here, please:
   <The code in the file>
   ```

- **What it produced & what I changed:** It produced the code needed to fix the pylint issues. I copied them verbatim and tested that this hook works as intended still

---

## Log

### #18

- **Date:** 2026-11-17
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Google Search AI
- **Files:** `src/pages/DetailsPage.jsx`
- **Prompt (verbatim):**

   ```
   <after log #17>
   I think I fixed it. I had this:
   <The code in the function>
   ```

- **What it produced & what I changed:** It produced the code needed to fix the pylint issues. I copied them verbatim and tested that this hook works as intended still

---

## Log

### #19 - Detail Page Sprites on Firefox

- **Date:** 2026-11-20
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `DetailPage.jsx`, `detail-styles.css` (Sprites section only)
- **Prompt (verbatim):**

```
Hello

I have this attached Detail Page

With this attached CSS for the sprites section

I am finding that on Firefox, the sprites are being smushed together. I don't seem to have this issue on Chrome. Any ideas what the issue is?
```

- **What it produced & what I changed:** It suggested that the issue had to do with the `min-width` of sprites components being set to 0. That removes the automatic minimum size that normally stops a flex item from shrinking below its contents. Chrome and Firefox resolve the `max-content` width of nested flex containers a little differently. If Firefox gives a group a width narrower than its non-wrapping `.sprites-list`, the `5rem` items overflow their group and overlap the next one, producing the appearance that the sprites are smushed together. It produced updated CSS for the sprites in the `@media` query. This included changing `flex` in `.sprite-groups` from `0 1 auto` to `1 1 auto`, chagning `flex` in `.sprite-group` from `0 0 auto` to `0 1 auto` and adding `min-width: auto` to `.sprite-group`, adding `flex-wrap: wrap` to `.sprites-list`, and adding `min-width: auto` to `.sprite-item`. However, while this fixed the issue of sprites smushing together, the sprites were still organized differently on Firefox compared to Chrome and the VSCode Integrated Browser. For large screens (laptops and desktops), the sprites are suppose to be organized with two games per row and the sprites in a row beneath each game. This is the case for Chrome and other browsers, but for Firefox, it shows three games per row with the sprites NOT in a row beneath each game. So I had to make some of my own changes after. I reversed the changes to `.sprite-group` and added `width: max-content` and `max-width: 100%`. I made `.sprites-list` a `grid` and added `width: max-content`. I removed `flex` from `.sprite-item` and added `min-width: 0`. This fixed the organization issue while still preventing the sprites from appearing smushed together.

---

## Log

### #20 - Minor Lighthouse Performance Optimizations

- **Date:** 2026-11-22
- **Member:** Rayan Alam
- **Tool / model:** free-tier ChatGPT (GPT-5.6 Luna)
- **Files:** `css/global-styles.css`, `src/components/Header.jsx`, `src/components/PokemonCard.jsx`, `src/components/PokemonGrid.jsx`, `src/App.jsx`

- **Prompt (verbatim):**

```text
I ran a Lighthouse performance audit on the production preview of our Pokéweb application and noticed that the mobile performance score was quite low.

I want to improve the Lighthouse performance score without significantly changing the application's existing functionality, design, or overall structure.

I will provide the relevant files, including global-styles.css, Header.jsx, PokemonCard.jsx, PokemonGrid.jsx, and App.jsx, along with the Lighthouse performance results.

Please review these files and identify the most effective initial optimizations, particularly for render-blocking resources, image loading, and unnecessary JavaScript execution.

Provide specific, code changes for each file rather than rewriting entire components. Preserve the existing search, filtering, pagination, favourites, navigation, and responsive layout.
```

- **What it produced & what I changed:** ChatGPT reviewed the Lighthouse performance results and the relevant application files to identify opportunities for improving initial page loading and rendering performance. It helped with targeted optimizations across the global stylesheet, header, Pokémon cards, grid, and application setup, focusing on resource loading and rendering efficiency. In particular, the Pokémon card images were configured to use lazy loading for non-priority images, eager loading and higher fetch priority for the first card, asynchronous decoding, and explicit image dimensions. The grid passes each card's index to support this loading priority. I applied the relevant changes while preserving the existing website design, navigation, search, filtering, pagination, and favourites functionality.

---

## Log

### #21 - Replace FontAwesome with SVG

- **Date:** 2026-11-23
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `SingleSelect.jsx`, `FilterPanel.jsx`, `Header.jsx`, `DetailPage.jsx` (`<i>` icon tags code only)
- **Prompt (verbatim):**

```
Hello

I have the following font awesome icons in my app

How can I remake these icons using SVGs?
```

- **What it produced & what I changed:** It produced JSX code that makes SVGs (using the `<svg>` and `<path>` tags) for each of the icons. I replaced the icon `<i>` tags in each of my provided JSX files with Claude's SVG-producing code. Furthermore, I had files (`PokemonCard.jsx` and `MultiSelect.jsx`) that used the same font awesome icons as my provided files, so I replaced their icons as well with the SVGs. Claude produces as well necessary CSS for the new SVGs. I changed all the CSS rules for the icons (in `detail-styles.css`, `filter-styles.css`, `global-styles.css`) to reference the SVGs instead (`i` -> `svg`) and added Claude's new necessary CSS rules in there as well. Finally, I removed the font awesome import from `index.html`.

---

## Log

### #22 - Replace REST API with GraphQL

- **Date:** 2026-11-23
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `dataUrl.js`, `usePokemonData.js` (first prompt), `useMoveTypes.js`, `usePokemonNavigation.js`, `pokemonMapper.js` (second prompt)
- **Prompt (verbatim):**

```
Hello

Currently, my Pokemon app fetches data from PokeAPI using REST API requests. At the startup of the app, two requests have to be made for each Pokemon (1025 Pokemon in total). This is expensive and hurts performance. I learned that PokeAPI offers a GraphQL endpoint that can retrieve a list of Pokemon and specific API fields rather than all. Example query:

query samplePokeAPIquery {
  gen3_species: pokemonspecies(
    where: {generation: {name: {_eq: "generation-iii"}}}
    order_by: {id: asc}
  ) {
    name
    id
  }
  generations: generation {
    name
    pokemon_species: pokemonspecies_aggregate {
      aggregate {
        count
      }
    }
  }
}

Can we change my usePokemonData.js to retrieve data with GraphQL instead? Can we leave REST API as a fallback since GraphQL has a rate limit?
```

follow-up prompt:

```
Can we now change fetching for the Detail page to use GraphQL with REST API as a fallback too? For the Detail page, we use separate requests for the Pokemon move types.
```

- **What it produced & what I changed:** For the first prompt, it produced an updated `usePokemonData.js` that uses GraphQL to fetch a list of Pokemon with select fields rather than individual queries for each Pokemon with all the fields (with REST API as a fallback). Furthermore, it produced an updated `dataUrl.js` now including `POKEAPI_BASE_URL`, `GRAPHQL_URL`, and `ARTWORK_URL`. Claude's updated `usePokemonData.js` stored the fetched Pokemon data in `localStorage`. I removed this since it's an expensive cache and may cause the user to miss new data. I moved new constants defined by Claude in `usePokemonData.js` (`REST_BATCH_SIZE`, `LIST_QUERY`) to `dataUrl.js`.
  For the second prompt, it produced a new file `usePokemonDetail.js` that, like the updated `usePokemonData.js`, uses GraphQL with REST API as a fallback. Unlike the updated `usePokemonData.js` though, it fetches the data for only a single Pokemon but still does a select list of fields, rather than all of them. It produced a refactored `usePokemonNavigation.js` that uses the new `usePokemonDetail.js` hook. For GraphQL, the move types come with the detail query. So `useMoveTypes.js` was changed only to be used when falling back to the REST API. The utils file `pokemonMapper.js` was changed to handle and map the GraphQL moves and details. Finally, Claude made `graphqlClient.js` which prevents GraphQL from being sent requests if the rate has been hit. For changes I made, I moved the constants it defined in `graphqlClient.js` and `useMoveTypes.js` to their own constants files `graphqlConstants.js` and `moveTypesConstants.js`. Furthermore, I changed `usePokemonData.js` to use the same `graphqlClient.js`.

---

## Log

### #23 - Install and Configure react-i18next

- **Date:** 2026-11-26
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `package.json`, `package-lock.json`, `src/i18n.js` (new), `src/locales/en.json` (new), `src/locales/fr.json` (new), `src/locales/ja.json` (new), `src/main.jsx`
- **Prompt (verbatim):**

```
Install and configure react-i18next.
Install the packages, create src/i18n.js, set up the src/locales/ folder (en.json, fr.json, ja.json) with an agreed key structure (nav.*, favourites.*, search.*, browse.*, detail.*, games.*), and set fallbackLng.
Confirm the build and the Netlify deploy still work. give me step by step
```

follow-up prompts:

```
can u give the contents for the three json files
```

```
how do i test and with run dev to ensure everything works before pushing
```

- **What it produced & what I changed:** It gave step-by-step instructions to install `i18next` and `react-i18next`, a `src/i18n.js` config with `fallbackLng: "en"`, and an import for `main.jsx` so i18n initializes before the app renders. It produced starter `en.json`, `fr.json` and `ja.json` files using the agreed key structure, including plural keys (`_one` / `_other`, with only `_other` for Japanese). For testing, it gave me a temporary test component with EN/FR/JA buttons, steps for testing the English fallback by deleting a key, and a `check-keys.mjs` script that compares the keys across the three files. I added the test component to `App.jsx`, confirmed the language switching, plurals and fallback worked, then removed the test component and reverted `App.jsx` before committing. I ran `npm run build` and checked the Netlify deploy preview.

---

## Log

### #24 - Language Switcher in the Navbar

- **Date:** 2026-11-26
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/i18n.js`, `src/constants/languages.js` (new), `src/components/LanguageSwitcher.jsx` (new), `src/components/Header.jsx`, `src/components/NavBar.jsx`, `src/constants/navLinks.js`, `css/global-styles.css`, `src/locales/*.json`
- **Prompt (verbatim):**

```
Build the LanguageSwitcher in the navbar.
Dropdown with native language names, using resolvedLanguage, with persistence and <html lang> syncing.
Style it responsively.
<NavBar.jsx code>
```

follow-up prompts:

```
<Header.jsx code> so in here or navbar works better
```

```
switching languge doenst do anything, and the search bar shouldnt change position, the language switcher should be to the left of it, and not make the search bar move
```

```
<CSS code> the styling needs to be fixed. the search bar is pushed away from the left side, it should not change position, the language siwtcher should be just placed to the left of the search bar , and we need to follow mobile first responsivness, so min-width
```

```
how do i get the switch language button in the nav bar to show in games and details page
```

```
could we improve the style of the language switcher button a bit
```

```
it got all smushed and is not the same height as the search bar
```

- **What it produced & what I changed:** It added `i18next-browser-languagedetector` to `i18n.js` for persistence in `localStorage`, with `supportedLngs` and `load: "languageOnly"` so `resolvedLanguage` always matches one of our three languages, plus a `languageChanged` listener that keeps `<html lang>` in sync. It produced a `LANGUAGES` constant with native names (English, Français, 日本語) and a `LanguageSwitcher` component using a native `<select>` with a visually hidden label. It recommended putting the switcher in `Header.jsx` rather than `NavBar.jsx`, since it isn't a route link. When switching appeared to do nothing, it explained that the UI text was still hardcoded, so I changed `navLinks.js` to use `labelKey` values, translated them with `t()` in `NavBar.jsx`, and translated the search label and placeholder in `Header.jsx`. I placed the switcher before the search bar in the JSX and wrote my own version of the header actions CSS, then asked Claude to convert my `max-width` queries to mobile-first `min-width` queries. I moved the switcher outside the `showSearch` condition so it appears on the Games and Detail pages. For the styling, it added a globe icon and an SVG chevron. The first version was squashed because of a duplicate media query in my CSS and a hardcoded height, so the final version stretches the switcher to the search bar's height and uses our design tokens.

---

## Log

### #25 - Translate the Search and Filter UI

- **Date:** 2026-11-26
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/locales/*.json`, `src/constants/filters.js`, `src/components/FilterPanel.jsx`, `src/components/selectForms/MultiSelect.jsx`, `src/components/selectForms/SingleSelect.jsx`, `src/pages/BrowsePage.jsx`, `src/components/Header.jsx`
- **Prompt (verbatim):**

```
<FilterPanel.jsx and BrowsePage.jsx code>
new task: Translate the Search and Filter UI.
Cover the SearchBar placeholder, FilterPanel labels, and the localized type, generation and region names in the filters, plus result counts and empty states.
```

follow-up prompts:

```
so what are the exact changes, which files specifically
```

```
<filters.js, MultiSelect.jsx, SingleSelect.jsx and Header.jsx code>
```

```
header isnt changing for some reason
```

- **What it produced & what I changed:** It explained that our filter state stores display strings (`"Fire"`, `"I · Kanto"`, `"Legendary"`) that `usePokemonFilters` compares against, so translating those arrays would break filtering when the language changes. Instead, it added a `getLabel` prop to `MultiSelect` so options are translated only when rendered, and changed `SORT_OPTIONS` to use `labelKey` with the same `value`s. It added `GENERATION_REGION_KEYS` to `filters.js` so generations show as the numeral plus the translated region name. It produced locale keys for the filter labels, all 18 types (using official French and Japanese names), the regions, the categories, the "N selected" summary, the result count plurals and the empty state, and translated the document title, heading, count and empty state in `BrowsePage.jsx`. I applied the changes. Category options at first didn't translate because I had placed `selected` and `categories` outside `browse.filters` in the locale files, so I moved them, and I added a missing `nav.pokemon` key to the Japanese file. I confirmed that filters selected in English stay selected after switching to French.

---

## Log

### #26 - Search by Localized Pokémon Names

- **Date:** 2026-11-26
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/constants/dataUrl.js`, `src/utils/pokemonMapper.js`, `src/hooks/usePokemonData.js`, `src/hooks/usePokemonFilters.js`, `src/utils/search.js` (new)
- **Prompt (verbatim):**

```
Make search work with localized names.
At minimum, search the localized names of loaded Pokémon, and keep English and slug search working. how to do this, what does this mean, or does the browsepage and the individual cards need to be updated with translations first
```

follow-up prompts:

```
<usePokemonData.js, PokemonProvider.jsx and dataUrl.js code>
```

```
<usePokemonBrowser.js code>
```

```
<usePokemonFilters.js code>
```

- **What it produced & what I changed:** It explained that Pokémon names come from PokéAPI species data rather than our locale files, and that the cards don't need to be translated first. It added `pokemonspeciesnames` for `en`, `fr`, `ja` and `ja-Hrkt` to `LIST_QUERY`, and a `buildLocalizedNames` helper in `pokemonMapper.js` that works for both the GraphQL and REST data, since the REST fallback already fetches the species object. It added `names` to `fromGraphql`, `toPokemon` and `toListItem`. It produced a new `utils/search.js` with a `normalize` function that ignores Latin accents only (so "evoli" matches "Évoli" without breaking Japanese characters) and a `matchesSearch` function that checks the slug, English name and current-language name. In `usePokemonFilters.js`, I imported it as `matchesQuery` because the hook already had a local `matchesSearch` variable, kept the existing number search (`25` / `#25`), and added `lang` to the `useMemo` dependencies so results update when the language changes. I tested French and Japanese names plus English, slug and number search. Cards and the Detail page still show English names, which is out of scope for this issue.

## Log

### #27 - Translate the Who's That Pokémon? UI

- **Date:** 2026-11-26
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/pages/GamePage.jsx`, `src/hooks/useWhosThatPokemon.js`, `src/locales/en.json`, `src/locales/fr.json`, `src/locales/ja.json`
- **Prompt (verbatim):**

```
<GamePage.jsx code>
Continuing off the last chat: I want to do this: Translate the Who's That Pokémon? UI.
Cover the silhouette screen text, reveal, and correct/incorrect feedback and score text.
```

follow-up prompts:

```
I just want you to tell me the steps for making the Who's That Pokémon game UI (cover the silhouette screen text, reveal, and correct/incorrect feedback and score text) use our new react-i18next translation framework.
```

```
<GamePage.jsx code>
So what am I changing in GamePage.jsx exactly? And I need the French and Japanese versions for <new en.json game keys>.
```

```
<Games page text: game card title, description, PLAY, page title, subtitle, "Game play area">
These things need to translate as well.
```

```
Do I need to add "Play again" as well? And do I need to translate the Pokémon names on the Games page, or is someone else doing that when they translate all the names from the data for the Browse and Details pages?
```

```
So could I just easily add it right now for the Who's That Pokémon game?
```

```
<GamePage.jsx and useWhosThatPokemon.js code>
```

- **What it produced & what I changed:** It gave me step-by-step instructions instead of code. These covered new locale keys under `games` (`submit`, `next`, `seeResults`, `gameOver`, `bestScore`, `play`, `playArea`, `selectPrompt`, `subtitle`, `documentTitle`) and a nested `games.silhouette` object (`name`, `description`, `cardAlt`, `progress`, `prompt`, `hiddenAlt`, `answerChoices`, `correct`, `incorrect`), with French and Japanese translations and `{{placeholders}}` for the round, score and Pokémon name. It explained replacing each hardcoded string in `GamePage.jsx` with `t()`. For the game-over text, it said to use the `<Trans>` component so the score can stay inside `<strong>`. It pointed out that `games.playAgain` already existed. Since `pokemonData` already has `names.en/fr/ja` from the localized search work, it suggested adding a `localizedNames` map to each round in `createSilhouetteRounds` and a `displayName` helper in `GamePage.jsx`. The helper is used only for the visible option labels, the revealed alt text and the feedback, so options and scoring still compare English names. I made all the edits myself. I also translated the Clues card's PLAY button because it uses the shared `games.play` key, and left the rest of the Clues UI untranslated. I tested all three languages, switched language mid-round, and checked that a correct answer still scores in French and Japanese.

---

## Log

### #28 - Shared Localized-Data Hooks

- **Date:** 2026-11-29
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `dataUrl.js`, `pokemonMapper.js`
- **Prompt (verbatim):**

```
Hello

Currently my app retrieves Pokemon's names from the API in three languages (English, French, Japanese) and then a map of translated names is created in buildLocalizedNames. This works but I want to instead have a getLocalized(namesArray, lang) function that returns the name (name of the Pokemon, name of the type, name of the move, etc.) in the requested language with an English fallback.

I also want a similar function useLocalizedName(resource) that returns the resource (species, types, abilities and moves) in the current i18n language and a function useLocalizedPokemon(id) that return the entirety of the translated Pokemon (name, type, abilities, moves).
```

- **What it produced & what I changed:** It produced four new files. The first was `localization.js` which has the `getLocalised(namesArray, lang)` function as well as an additional function it created `prettifySlug` which handles Pokemon like Mr. Mime, whose name the API returns as 'mr-mime'. The second was `useLocalizedName.js` which has the `useLocalizedName(resource)` function. The third was `useResourceNames.js`, a file that I did not request but which it made anyway to handle fetching translated names for types, abilities, and moves since `dataUrl.js` currently only fetches the translated Pokemon names. The final was `useLocalizedPokemon.js` which has the `useLocalizedPokemon(id)` function. I renamed the files, functions, and imports to change the 'z' to an 's' for Canadian English spelling. The constant `LANG_ALIASES` which was originally put in `localisation.js` I moved to the `language.js` constants file. I changed the `dataUrl.js` constants file to have a constant for the list of languages we are retrieving names for, changed the graphQL `LIST_QUERY` to reference that languages list and added fetching the translated names of Pokemon to the graphQL `DETAIL_QUERY` as well. I removed the `buildLocalizedNames` function in the `pokemonMapper.js` and updated all references to it in other files like `usePokemonData.js` or `useWhosThatPokemon` since it was no longer needed and instead changed those files to use our new hooks.

---

## Log

### #29 - useResourceLabel

- **Date:** 2026-11-29
- **Member:** Mason Shipton
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `useResourceNames.js`
- **Prompt (verbatim):**

```
Hello

Currently my useResourceNames function simply returns a table of data. I need another function that calls useResourceNames and returns the labels that I can use.
```

- **What it produced & what I changed:** It created a hook, `useResourceLabel`, that uses `useResourceNames`. The hook returns a function that converts a slug into its translated name for the current language. I called it in `useCluesGame` (for "type"), passed the resulting `typeLabel` function into `generateClues` so the type clue values are translated, and replaced the hardcoded "None" with a `games.clues.none` translation key.

---

## Log

### #30 - Details Page localization

- **Date:** 2026-12-01
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Github Copilot Student Tier
- **Files:** `DataStatus.jsx`, `EvolutionChain.jsx`, `dataUrl.js`, `detailConstants.js`, `languages.js`, `useEvolutionChain.js`, `useLocalisedPokemon.js`, `useLocalisedPokemon.test.jsx`, `useResourceNames.js`, `useResourceNames.test.jsx`, `en.json`, `fr.json`, `ja.json`, `DetailPage.jsx`, `localisation.js`, `moveUtils.js`, `moveUtils.test.js`, `pokemonMapper.js`, `pokemonMapper.test.js`
- **Prompt (verbatim):**

```
As of now we have a WIP on bringing this website to French and Japanese translations. As of now most of it has been implemeneted for the site-header, filters, and other hardcoded texts. The Clue Game minigame is supposedly using logic from useLocalisedPokemon.js to pull the translated texts from what I assume to be from the API.

I want you to change the pokemon details page to also change it's text to the selected language from class="language-select" in a similar way that the Clues Game used @useLocalisedPokemon.js to pull translation from API. I.e. get the translation for the pokemons names, types, heigh, weight, abilities, egg group, pokedex descriptions, evolutions, moves (which include all the differen games from moves-version), its sprites, etc.

Also translate hardcoded stuff such as (but not limited to) Play Cry for the cry-player, previous and next pokemon for the details-nav, the titles of each section in the details page, stats, favourite button, back-button, etc. The code currently follow WCAG, please try to keep it with the translations. Fall back to Rnglish translation if failure.
```

I then followed up with

```
This is good, but I do want to ask why do I not see translations for 1. the egg group types, 2. multiple games from the moves card (such as Xd, Colosseum, Legends Za, Blue Japan, Red Green Japan, Brilliant Diamond Shining Pearl, etc for Bulbasaur) 3. Game names under sprites and cry card (such as pokemon showdown for Bulbasaur)
```

- **What it produced & what I changed:** I will indicate what I changed personally.

1. DataStatus.jsx: Added errortext and retry text parameters to support localization
2. EvolutionChain.jsx: Replaced hardcoded english text with translated texts/labels depending on selected language.
3. dataUrl.jsx: Fixed "ja-hrkt" capitalization AND updated LIST_QUERY for new localization
4. detailConstants.js: Removed hardcoded english labels for details page constants to be localized
5. languages.js: Fixed "ja-hrkt" capitalization
6. useEvolutionChain.js: TBD
7. useLocalisedPokemon.js: `pokemon` as function param instead of `id` AND including eggGroups/description in its memo
8. useLocalisedPokemon.text.jsx: Testing pokemon details changing when selecting different langauges.
9. useResourceNames.js: Fixed "ja-hrkt" capitalization plus adding egg-groups.
10.   useResourceNames.text.jsx: Test resource changes.
11.   en/fr/ja.json: Added hardcoded values for details page
12.   DetailPage.jsx: Replaced all labels and info to display the selected language.
13.   localisation.js Makes sure the codes and localization names match
14.   moveUtils.js Updated with new games and updated getVersionGroups logic
15.   moveUtils.test.js Test ordering of games.
16.   pokemonMapper.js Updated logic
17.   pokemonMapper.text.js Tests evolution chain and pokedex description for different languages.

---

## Log

### #31 - localization trimming/confliction resolution.

- **Date:** 2026-12-01
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Github Copilot Student Tier
- **Files:** `EvolutionChain.jsx`, `FilterPanel.jsx`,`useCluesGame.jsx`, `en.json`, `fr.json`, `ja.json`, `BrowsePage.jsx`, `DetailPage.jsx`, `FavouritesPage.jsx`, `GamePage.jsx`
- **Prompt (verbatim):**

```
Some updates to main has happened. There are now duplicate constants in each of the 3 json files for languages. Please prune them so both uses come from a single constant instead of duplicates
```

- **What it produced & what I changed:** At first I manually was fixing conflicting issues founded between my changes and Wingfung's changes regarding localization. I then asked AI to resolve the rest of the duplicate issues itself.

---

## Log

### #32 - API request fixs

- **Date:** 2026-12-01
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** Github Copilot Student Tier
- **Files:** `usePokemonData.js`, `usePokemonDetail.js`, `useResourceNames.js`, `useResourceNames.test.jsx`, `graphqlClient.js`, `graphqlClient.test.js`
- **Prompt (verbatim):**

```
Help me fix these performance issues from the browsing page. I will provice what the Console says:
<pasted console errors and warnings from detail and browsing page>
```

- **What it produced & what I changed:** Kept GraphQL failures from cascading and fixed the issues where the contents of the page would not load.

---

## Log

### #33 - Fix Localised Name Search

- **Date:** 2026-12-02
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `src/utils/searchUtils.js`
- **Prompt (verbatim):**

```
The search bar only matches English names in all three languages. What files do you need to fix this?
```

follow-up prompts:

```
<usePokemonFilters.js, Header.jsx, usePokemonData.js, searchUtils.js and localisation.js code>
```

```
When I type a letter, the whole page goes blank.
```

```
Does the search handle special characters like spaces, hyphens, the apostrophe in Farfetch'd, and periods? Both the pretty names and the slugs should work.
```

- **What it produced & what I changed:** It found that `matchesSearch` read `names.en` and `names[lang]` as object keys, but after the switch to `getLocalised` (#28), `names` is an array, so only the slug was ever searched. It rewrote the function to collect every name for the current language and its aliases (so Japanese matches both `ja` and `ja-Hrkt`) plus English. The blank page was a missing `LANG_ALIASES` import on my part. For punctuation, it explained that spaces and apostrophes had to match the slug or the name exactly, and added a `compact` helper that strips everything except letters, digits and combining marks on both the query and the names. At first I only applied it to the query side, which is why spaces didn't work, but after applying it to both sides, "mr mime", "farfetch'd", "ho oh", "type null", "evoli" and Japanese names all match. I kept `normalize` unchanged in case other files rely on it.

---

## Log

### #34 - Header Overlap and Form Field Warnings

- **Date:** 2026-12-02
- **Member:** Rayan Alam
- **Tool / model:** free-tier Claude (Claude Sonnet 5.5)
- **Files:** `css/global-styles.css`, `src/components/PokemonCard.jsx`, `src/components/selectForms/MultiSelect.jsx`
- **Prompt (verbatim):**

```
Two issues were reported to me. First, the nav links overlap with the language switcher and search bar when the page width is reduced. Second, Chrome flagged that the game version select in the moves card doesn't have an id or name. What do these mean and how do I fix them?
```

follow-up prompts:

```
<global-styles.css, NavBar.jsx, DetailPage.jsx and LanguageSwitcher.jsx code>
```

```
<git grep output listing every input and select in src>
```

- **What it produced & what I changed:** It explained that from 50em, the header used a `1fr auto 1fr` grid, which gives the search area only half the leftover space, and that `min-width: 0` on `.site-header__actions` let it overflow into the nav. It changed the grid to `auto 1fr auto` and moved both header breakpoints from 50em to 62em, so the wrapped layout is used until everything fits on one line. I tested the breakpoint in French, since it has the longest labels. For the Chrome warning, it explained that form fields need an `id` or `name` for autofill. It checked every `<input>` and `<select>` in the project, and the ones missing both were the favourite checkbox in `PokemonCard.jsx` and the MultiSelect checkboxes. Since those repeat on the page, I gave them a shared `name` instead of an `id`. The Detail Page fixes (the version select and the favourite checkbox) were passed to the teammate who owns that page.

---

## Log

### #35 - Header Overlap and Form Field Warnings

- **Date:** 2026-12-03
- **Member:** Wingfung Hu
- **Tool / model:** GitHub Copilot in VS Code
- **Files:** `useCluesGame.js`, `useGuessAutocomplete.js`, `GamePage.jsx`, `pokemonUtils.js`
- **Prompt (verbatim):**

```
So I have some issues:

The current pokemonclues game guesses doesn't accept Japanese guesses, and the autofill
feature doesnt' appear for japanese in any scenario (ex. typing English/Japanese doesn't work).

Also, submitting a blank response for the first guess of any round in japanese translation mode always submits bulbasaur, and history of guesses only shows english version (same for the win message).

When guessing pokemon names with spaces, the guess history displays the non-pretty version (Mr-mime instead of Mr. Mime), and this happens to other pokemon's where the names have added characters (ex. Farfetch'd).

Could you please help me fix these issues?
```

- **What it produced & what I changed:** It found that normalize removed every non-Latin character, causing Japanese Pokémon names to normalize to an empty string. That also let a blank guess match the first Pokémon. It updated normalization to retain Unicode letters and numbers, ignore Latin accents and punctuation, and treat hiragana and katakana as equivalent while preserving voiced kana. The autocomplete now blocks blank guesses and submits the canonical name alongside the localized label. The clue game uses the canonical name for answer checking and the localized label in guess history. Both correct and incorrect feedback now display the localized answer.

---

## Log

### #36 - Separate Regular and Hidden abilities

- **Date:** 2026-12-03
- **Member:** Aryan Kashefi-Aazam
- **Tool / model:** GitHub Copilot in VS Code
- **Files:** `detail-styles.css`, `dataUrl.js`, `useLocalisedPokemon.js`, `useLocalisedPokemon.test.jsx`, `en.json`, `fr.json`, `ja.json`, `DetailPage.jsx`, `pokemonMapper.js`, `pokemonMapper.test.js`
- **Prompt (verbatim):**

```
As of now in our details page, we display the abilities of a pokemon in the head of the page as a list which seperate the abilities by ", ".  Please seperate these abilities as Regular and Hidden instead of how it is combined right now.

After figuring out how to seperate and implement them (with the localization AND WCAG in mind), give ideas on how to reformat the head card.

Keep in mind we are assuming there will always be Regular abilities on every pokemon, but there will sometimes not be hidden.

I was thinking of adding the hidden label to the right of the abilities label. It could also be possible to put it as another entry in the head-stats, but that would cause issues because the head-image stretches to fit, so another entry would make it look weird.
```
followed up with:
```
This is good. A few changes. Remove the "Regular:" text prior to the regular ability. Keep the weight/thickness of the ability names as bold and make the weight/thickness of the "Hidden: " label the same as what "weight, height, egg group" weight is to keep consistancy.
I also want the "Hidden: " label and all of the hidden abilities listed in italics.

After you do this, explain all the changes you made so far (including the changes from the last prompt) and why.
```

- **What it produced & what I changed:** Overall, all it has done was seperate the "abilities" row in the head card of the details page into a more complex part that shows abilities and hidden ability's next to them if the latter is available, so:
1. It added new CSS to format the text how I wanted it.
2. Changed the GraphQL inquiry to include an isHidden flag.
3. Added constant for locales to display the label "Hidden:" 
4. Changed a lot of logic that would assume abilities as a whole into handling hiddenVSnon-hidden items (useLocalisedPokemon, useLocalisedPokemon.text.jsx, DetailPage.jsx, pokemonMapper.js, pokemonMapper.test.js)