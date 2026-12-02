// AI-assisted - see AI-USAGE.md #<30, 32>

import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { useResourceNames } from "./useResourceNames";

const { fetchJsonMock, graphqlRequestMock } = vi.hoisted(() => ({
    fetchJsonMock: vi.fn(),
    graphqlRequestMock: vi.fn(),
}));

vi.mock("../utils/fetchJson", () => ({ fetchJson: fetchJsonMock }));
vi.mock("../utils/graphqlClient", () => ({
    graphqlRequest: graphqlRequestMock,
    isGraphqlDisabledError: (error) => error?.name === "GraphqlDisabledError",
}));

describe("useResourceNames", () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    test("queries egg-group names with PokeAPI's lowercase Japanese language code", async () => {
        graphqlRequestMock.mockResolvedValue({
            egggroup: [{
                name: "plant",
                egggroupnames: [
                    { name: "Plant", language: { name: "en" } },
                    { name: "しょくぶつ", language: { name: "ja-hrkt" } },
                ],
            }],
        });

        const { result } = renderHook(() => useResourceNames("egg-group"));
        await waitFor(() => expect(result.current).not.toBeNull());

        expect(graphqlRequestMock.mock.calls[0][0]).toContain('"ja-hrkt"');
        expect(result.current.get("plant")).toContainEqual({
            name: "しょくぶつ",
            language: { name: "ja-hrkt" },
        });
    });

    test("keeps lowercase ja-hrkt names when the REST fallback is used", async () => {
        graphqlRequestMock.mockRejectedValue(new Error("GraphQL unavailable"));
        fetchJsonMock
            .mockResolvedValueOnce({
                results: [{ name: "plant", url: "https://pokeapi.co/api/v2/egg-group/7/" }],
                next: null,
            })
            .mockResolvedValueOnce({
                names: [{ name: "しょくぶつ", language: { name: "ja-hrkt" } }],
            });
        vi.spyOn(console, "warn").mockImplementation(() => {});

        const { result } = renderHook(() => useResourceNames("test-egg-group"));
        await waitFor(() => expect(result.current).not.toBeNull());

        expect(result.current.get("plant")).toContainEqual({
            name: "しょくぶつ",
            language: { name: "ja-hrkt" },
        });
        expect(fetchJsonMock).toHaveBeenCalledTimes(2);
        vi.restoreAllMocks();
    });
});
