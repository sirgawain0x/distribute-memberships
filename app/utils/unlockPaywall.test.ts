import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { MEMBERSHIP_CHECKOUT_ENABLED } from "./membershipCheckout.ts";
import {
  generateCheckoutUrlWithReferrer,
  getDefaultPaywallConfig,
  getUnlockPaywallCheckoutUrl,
} from "./unlockPaywall.ts";

const REFERRER = "0x1111111111111111111111111111111111111111" as const;
const REDIRECT = "https://example.test/callback";

describe("membership checkout pause", () => {
  it("ships with checkout disabled", () => {
    assert.equal(MEMBERSHIP_CHECKOUT_ENABLED, false);
  });

  it("does not return hosted checkout URLs while paused", () => {
    assert.equal(getUnlockPaywallCheckoutUrl(REFERRER, REDIRECT), null);
    assert.equal(
      generateCheckoutUrlWithReferrer(REFERRER, REDIRECT),
      null,
    );
  });

  it("keeps default paywall lock config addresses unchanged", () => {
    const config = getDefaultPaywallConfig();
    assert.deepEqual(Object.keys(config.locks).sort(), [
      "0x13b818daf7016b302383737ba60c3a39fef231cf",
      "0x9c3744c96200a52d05a630d4aec0db707d7509be",
      "0xf7c4cd399395d80f9d61fde833849106775269c6",
    ]);
  });
});