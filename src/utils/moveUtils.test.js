// AI-assisted - see AI-USAGE.md #30

import { describe, expect, test } from "vitest";
import { getVersionGroups } from "./moveUtils";

describe("getVersionGroups", () => {
    test("orders all current API version groups and places unknown groups last", () => {
        const moves = [{
            details: [
                { versionGroup: "legends-za" },
                { versionGroup: "red-green-japan" },
                { versionGroup: "brilliant-diamond-shining-pearl" },
                { versionGroup: "colosseum" },
                { versionGroup: "unknown-future-group" },
                { versionGroup: "red-blue" },
            ],
        }];

        expect(getVersionGroups(moves)).toEqual([
            "red-blue",
            "colosseum",
            "brilliant-diamond-shining-pearl",
            "red-green-japan",
            "legends-za",
            "unknown-future-group",
        ]);
    });
});
