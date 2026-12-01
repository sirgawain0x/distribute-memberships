/**
 * Reversible kill-switch for Unlock membership purchase / checkout paths.
 * Set to `true` to restore hosted checkout and in-app USDC approve + purchase flows.
 */
export const MEMBERSHIP_CHECKOUT_ENABLED = false;

export const MEMBERSHIP_CHECKOUT_PAUSED_MESSAGE =
  "Membership checkout is temporarily paused.";

export function isMembershipCheckoutEnabled(): boolean {
  return MEMBERSHIP_CHECKOUT_ENABLED;
}