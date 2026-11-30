/** Runs once when the Next.js server starts. See src/server/startup.ts. */
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { runStartupChecks } = await import("@/server/startup");
    runStartupChecks();
  }
}
