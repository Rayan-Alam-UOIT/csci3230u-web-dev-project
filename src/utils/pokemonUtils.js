// AI-assisted - see AI-USAGE.md #<3>

export function normalize(text) {
   return text
      .normalize("NFD")
      .replace(/(\p{Script=Latin})\p{M}+/gu, "$1")
      .normalize("NFC")
      .replace(
         /[\u3041-\u3096]/g,
         (character) => String.fromCharCode(character.charCodeAt(0) + 0x60), // AI-assisted - see AI-USAGE.md #35
      )
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]/gu, ""); // AI-assisted - see AI-USAGE.md #35
}

export function capitalize(name) {
   return name.charAt(0).toUpperCase() + name.slice(1);
}

export function titleCase(text) {
   return text.split(/[ -]+/).map(capitalize).join(" ");
}

export function chooseRandomPokemon(rounds, count) {
   const available = [...rounds];
   const chosen = [];

   while (chosen.length < count && available.length > 0) {
      const randomIndex = Math.floor(Math.random() * available.length);
      chosen.push(available.splice(randomIndex, 1)[0]);
   }

   return chosen;
}

export function shuffle(list) {
   return chooseRandomPokemon(list, list.length);
}
