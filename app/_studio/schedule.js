/** @typedef {import('./scenes').Theme} Theme */

// Local start hours, inclusive. Pool order determines the daily rotation
// and the first available alternative if two adjacent periods overlap.
/** @type {ReadonlyArray<{hour: number, pool: readonly Theme[]}>} */
export const schedule = [
  { hour: 0, pool: ['magic', 'city', 'cyber'] },
  { hour: 5, pool: ['summit', 'valhalla'] },
  { hour: 9, pool: ['harbor', 'habitat'] },
  { hour: 14, pool: ['habitat', 'harbor', 'valhalla'] },
  { hour: 17, pool: ['earth'] },
  { hour: 20, pool: ['cyber', 'magic', 'city'] }
]

function pick(pool, day) {
  return pool[((day % pool.length) + pool.length) % pool.length]
}

/**
 * @param {Date} date
 * @returns {Theme}
 */
export function scheduledTheme(date) {
  // Count calendar dates, independent of the length of a local DST day.
  const day =
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  const midnight = schedule[0].pool
  let theme = pick(midnight, day)
  for (let i = 1; i < schedule.length; i++) {
    const { hour, pool } = schedule[i]
    if (date.getHours() < hour) break
    const next = i === schedule.length - 1 ? pick(midnight, day + 1) : undefined
    const preferred = pick(pool, day)
    const available = candidate => candidate !== theme && candidate !== next
    theme = available(preferred) ? preferred : pool.find(available) ?? preferred
  }
  return theme
}

/** @param {Date} date */
export function nextPeriod(date) {
  const next = schedule.find(period => period.hour > date.getHours())
  const boundary = new Date(date)
  boundary.setHours(next?.hour ?? 24, 0, 0, 0)
  return boundary
}
