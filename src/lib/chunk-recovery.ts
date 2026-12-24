/** Shared session key used to prevent repeated reload loops after a failed Vite chunk import. */
export function chunkRecoveryKey(pathname = window.location.pathname): string {
  return `lonawiki:chunk-recovery:${pathname}`;
}

/** Clear the one-shot recovery flag only after a section has mounted successfully. */
export function clearChunkRecoveryAttempt(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(chunkRecoveryKey());
  } catch {
    // Storage can be unavailable in private mode; the error boundary still works.
  }
}
