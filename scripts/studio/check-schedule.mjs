import assert from 'node:assert/strict'
import {
  nextPeriod,
  schedule,
  scheduledTheme
} from '../../app/_studio/schedule.js'

assert.equal(schedule[0].hour, 0)
const counts = schedule.map(({ hour, pool }, i) => {
  assert(Number.isInteger(hour) && hour >= 0 && hour < 24)
  if (i) assert(hour > schedule[i - 1].hour)
  assert(pool.length > 0 && new Set(pool).size === pool.length)
  return new Map(pool.map(theme => [theme, 0]))
})

// Use a leap year to exercise midnight, New Year and local DST boundaries.
for (let day = 1; day <= 366; day++) {
  for (const [i, { hour, pool }] of schedule.entries()) {
    const start = new Date(2024, 0, day, hour)
    const end = new Date(2024, 0, day, schedule[i + 1]?.hour ?? 24)
    const last = new Date(end.getTime() - 1)
    const theme = scheduledTheme(start)
    assert(pool.includes(theme))
    counts[i].set(theme, counts[i].get(theme) + 1)
    assert.equal(scheduledTheme(last), theme)
    assert.notEqual(scheduledTheme(end), theme)
    assert.deepEqual(nextPeriod(start), end)
    assert.deepEqual(nextPeriod(last), end)
  }
}
for (const period of counts) {
  const times = [...period.values()]
  assert(Math.min(...times) > 0)
  assert(Math.max(...times) - Math.min(...times) <= 1)
}
assert.deepEqual(
  new Set(schedule.flatMap(period => period.pool)),
  new Set([
    'summit',
    'harbor',
    'earth',
    'city',
    'habitat',
    'cyber',
    'magic',
    'valhalla'
  ])
)
