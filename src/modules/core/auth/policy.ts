export const SESSION_IDLE_TIMEOUT_MS = 15 * 60 * 1000
export const SESSION_ABSOLUTE_TIMEOUT_MS = 8 * 60 * 60 * 1000

export function buildSessionExpiry(now = new Date()): Date {
  return new Date(now.getTime() + SESSION_IDLE_TIMEOUT_MS)
}
