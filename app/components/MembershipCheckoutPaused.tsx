import { MEMBERSHIP_CHECKOUT_PAUSED_MESSAGE } from "../utils/membershipCheckout";

type MembershipCheckoutPausedNoticeProps = {
  className?: string;
};

export function MembershipCheckoutPausedNotice({
  className = "",
}: MembershipCheckoutPausedNoticeProps) {
  return (
    <p
      role="status"
      className={`text-sm text-[var(--app-foreground-muted)] ${className}`}
    >
      {MEMBERSHIP_CHECKOUT_PAUSED_MESSAGE}
    </p>
  );
}