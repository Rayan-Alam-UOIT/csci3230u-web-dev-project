// AI-assisted - see AI-USAGE.md #<13, 30>

export const MOVE_METHOD_ORDER = ["level-up", "machine", "egg", "tutor"];

export const MOVE_METHOD_LABELS = {
    "level-up": "Level Up",
    machine: "TM / HM",
    egg: "Egg",
    tutor: "Tutor",
};

const VERSION_GROUP_ORDER = [
    "red-blue",
    "yellow",
    "gold-silver",
    "crystal",
    "ruby-sapphire",
    "emerald",
    "firered-leafgreen",
    "diamond-pearl",
    "platinum",
    "heartgold-soulsilver",
    "black-white",
    "colosseum",
    "xd",
    "black-2-white-2",
    "x-y",
    "omega-ruby-alpha-sapphire",
    "sun-moon",
    "ultra-sun-ultra-moon",
    "lets-go-pikachu-lets-go-eevee",
    "sword-shield",
    "the-isle-of-armor",
    "the-crown-tundra",
    "brilliant-diamond-shining-pearl",
    "legends-arceus",
    "scarlet-violet",
    "the-teal-mask",
    "the-indigo-disk",
    "red-green-japan",
    "blue-japan",
    "legends-za",
    "mega-dimension",
    "champions",
];
const VERSION_GROUP_INDEX = new Map(VERSION_GROUP_ORDER.map((group, index) => [group, index]));

export function getVersionGroups(moves) {
    const groups = [...new Set(moves.flatMap((m) => m.details.map((d) => d.versionGroup)))];
    return groups.sort((a, b) => {
        const orderA = VERSION_GROUP_INDEX.get(a);
        const orderB = VERSION_GROUP_INDEX.get(b);

        if (orderA === undefined && orderB === undefined) return a.localeCompare(b);
        if (orderA === undefined) return 1;
        if (orderB === undefined) return -1;
        return orderA - orderB;
    });
}

export function groupMovesByMethod(moves, versionGroup) {
    const groups = {};
    for (const move of moves) {
        for (const d of move.details) {
            if (d.versionGroup !== versionGroup) continue;
            (groups[d.method] ??= []).push({ ...move, level: d.level });
        }
    }
    groups["level-up"]?.sort((a, b) => a.level - b.level);
    return groups;
}