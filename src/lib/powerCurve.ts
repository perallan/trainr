import type { ActivityRecord } from '../features/import/fitParser';

export function calculateBestAveragePower(
  records: ActivityRecord[],
  durationSeconds: number,
): number | undefined {
  if (durationSeconds <= 0) {
    return undefined
  }

  const powerRecords = records.filter(
    (record) =>
      record.timestamp !== undefined &&
      record.power !== undefined,
  )

  if (powerRecords.length === 0) {
    return undefined
  }

  let left = 0
  let rollingSum = 0
  let bestAverage: number | undefined

  for (let right = 0; right < powerRecords.length; right++) {
    const current = powerRecords[right]

    if (
      current?.timestamp === undefined ||
      current.power === undefined
    ) {
      continue
    }

    rollingSum += current.power

    const windowStart =
      current.timestamp.getTime() -
      (durationSeconds - 1) * 1000

    while (left <= right) {
      const oldest = powerRecords[left]

      if (
        oldest?.timestamp === undefined ||
        oldest.timestamp.getTime() >= windowStart
      ) {
        break
      }

      rollingSum -= oldest.power ?? 0
      left++
    }

    const oldest = powerRecords[left]

    if (oldest?.timestamp === undefined) {
      continue
    }

    const windowDuration =
      (current.timestamp.getTime() -
        oldest.timestamp.getTime()) /
      1000

    if (windowDuration < durationSeconds - 1) {
      continue
    }

    const sampleCount = right - left + 1
    const average = rollingSum / sampleCount

    if (
      bestAverage === undefined ||
      average > bestAverage
    ) {
      bestAverage = average
    }
  }

  return bestAverage
}

export type PowerCurvePoint = {
  duration: number
  power: number | undefined
}

export const POWER_CURVE_DURATIONS = [
  5,
  15,
  30,
  60,
  300,
  1200,
  3600,
] as const

export function calculatePowerCurve(
  records: ActivityRecord[],
): PowerCurvePoint[] {
  return POWER_CURVE_DURATIONS.map((duration) => ({
    duration,
    power: calculateBestAveragePower(
      records,
      duration,
    ),
  }))
}
