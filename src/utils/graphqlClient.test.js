// AI-assisted - see AI-USAGE.md #32

import { afterEach, describe, expect, test, vi } from "vitest";
import {
   graphqlRequest,
   isGraphqlDisabledError,
} from "./graphqlClient";

describe("graphqlRequest", () => {
   afterEach(() => {
      vi.unstubAllGlobals();
   });

   test("does not send queued requests after a rate limit opens the circuit", async () => {
      const fetchMock = vi.fn().mockResolvedValue({
         status: 429,
         ok: false,
         headers: { get: () => null },
      });
      vi.stubGlobal("fetch", fetchMock);

      const results = await Promise.allSettled([
         graphqlRequest("query First", {}),
         graphqlRequest("query Second", {}),
         graphqlRequest("query Third", {}),
      ]);

      expect(fetchMock).toHaveBeenCalledTimes(1);
      expect(results[0].reason.message).toBe("GraphQL rate limit reached");
      expect(results.slice(1).every(
         ({ status, reason }) => status === "rejected" && isGraphqlDisabledError(reason),
      )).toBe(true);
   });
});
