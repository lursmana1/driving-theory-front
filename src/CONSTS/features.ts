/**
 * Forgot-password link + /auth/forgot-password page.
 * Off until the Resend sending domain (DNS) is verified and the backend has
 * RESEND_API_KEY / EMAIL_FROM. Flip to `true` to show it.
 */
export const PASSWORD_RESET_ENABLED = true;

/**
 * Sponsor slots (`AdSlot`, `src/CONSTS/sponsors.ts`). On for the `dev` demo of the Gori school „რბოლა“ (12-16):
 * Gori pages, tickets, study plan, landing; nothing in or after the exam, so the exam-page trial is untouched.
 * Must be `false` (or signed deals only) before anything merges into main.
 */
export const ADS_ENABLED = true;
