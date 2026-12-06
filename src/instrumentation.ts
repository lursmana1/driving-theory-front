/** Runs once when a Next.js server starts (see node_modules/next/dist/docs/01-app/02-guides/instrumentation.md). */
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { scheduleIndexNowOnStart } = await import("@/lib/indexNowOnStart");
  scheduleIndexNowOnStart();
}
