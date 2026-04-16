type RateLimitEntry = {
  failures: number
  blockedUntil: number | null
}

const loginFailures = new Map<string, RateLimitEntry>()
const MAX_FAILURES = 5
const BLOCK_WINDOW_MS = 15 * 60 * 1000

export function assertLoginAllowed(email: string, now = Date.now()) {
  const key = email.toLowerCase()
  const entry = loginFailures.get(key)

  if (!entry) {
    return
  }

  if (entry.blockedUntil && entry.blockedUntil > now) {
    throw new Error('Too many failed login attempts. Please try again later.')
  }

  if (entry.blockedUntil && entry.blockedUntil <= now) {
    loginFailures.delete(key)
  }
}

export function recordLoginFailure(email: string, now = Date.now()) {
  const key = email.toLowerCase()
  const current = loginFailures.get(key) ?? { failures: 0, blockedUntil: null }
  const failures = current.failures + 1

  loginFailures.set(key, {
    failures,
    blockedUntil: failures >= MAX_FAILURES ? now + BLOCK_WINDOW_MS : null,
  })
}

export function clearLoginFailures(email: string) {
  loginFailures.delete(email.toLowerCase())
}

export function resetLoginRateLimitState() {
  loginFailures.clear()
}
