/**
 * Forgot-password link + /auth/forgot-password page.
 * Off until the Resend sending domain (DNS) is verified and the backend has
 * RESEND_API_KEY / EMAIL_FROM. Flip to `true` to show it.
 */
export const PASSWORD_RESET_ENABLED = true;

/**
 * Sponsor slots (`AdSlot`, `src/CONSTS/sponsors.ts`). On for the `dev` demo with sample advertisers only;
 * must be `false` (or real deals in `SPONSORS`) before anything merges into main.
 * Off on `dev` since 2026-12-14 while people try the new exam page; `true` brings the demo back.
 */
export const ADS_ENABLED = false;
