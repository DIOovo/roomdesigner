import assert from "node:assert/strict";
import test from "node:test";
import { getShoppingRecommendations } from "../lib/shopping/bathroom-recommendations.ts";

test("paid bathroom results get style-specific retailer recommendations", () => {
  const request = { roomType: "Bathroom", style: "Japandi" };
  const japandi = getShoppingRecommendations({ ...request, creditSource: "subscription" });
  const modern = getShoppingRecommendations({ ...request, style: "Modern", creditSource: "credit_pack" });

  assert.equal(japandi.length, 4);
  assert.equal(modern.length, 4);
  assert.deepEqual(getShoppingRecommendations({ ...request, creditSource: "credit_pack" }), japandi);
  assert.deepEqual(getShoppingRecommendations({ ...request, style: "Modern", creditSource: "subscription" }), modern);
  assert.equal(new Set([...japandi, ...modern].map(({ url }) => url)).size, 8);
});

test("demo, legacy free and unverified credits cannot unlock the shopping list", () => {
  for (const creditSource of [null, "free", "manual"]) {
    assert.deepEqual(getShoppingRecommendations({ roomType: "Bathroom", style: "Japandi", creditSource }), []);
  }
  assert.deepEqual(getShoppingRecommendations({ roomType: "Kitchen", style: "Modern", creditSource: "subscription" }), []);
  assert.deepEqual(getShoppingRecommendations({ roomType: "Bathroom", style: "__proto__", creditSource: "credit_pack" }), []);
});

test("shopping links are direct, untracked US retailer product pages", () => {
  const retailerPages = {
    IKEA: { host: "www.ikea.com", path: /^\/us\/en\/p\/[^/]+-s?\d+\/$/ },
    "Home Depot": { host: "www.homedepot.com", path: /^\/p\/[^/]+\/\d+$/ },
    Amazon: { host: "www.amazon.com", path: /^\/dp\/[A-Z0-9]{10}$/ },
  };
  for (const style of ["Japandi", "Modern"]) {
    for (const item of getShoppingRecommendations({ roomType: "Bathroom", style, creditSource: "subscription" })) {
      const link = new URL(item.url);
      const retailer = retailerPages[item.retailer];
      assert.equal(link.protocol, "https:");
      assert.equal(link.host, retailer.host);
      assert.match(link.pathname, retailer.path);
      assert.equal(link.search, "");
      assert.equal(link.hash, "");
    }
  }
});
