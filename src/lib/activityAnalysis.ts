import type { ActivityRecord } from '../features/import/fitParser';

export type ActivityRangeStats = {
  duration: number
  distance: number
  avgPower: number | undefined
  maxPower: number | undefined
  workKj: number | undefined
  normalizedPower: number | undefined
  avgHeartRate: number | undefined
  avgCadence: number | undefined
  avgSpeed: number | undefined
}

function average(values: number[]): number | undefined {
  if (values.length === 0) return undefined

  return values.reduce((sum, value) => sum + value, 0) / values.length
}

function calculateWorkKj(
  records: ActivityRecord[],
): number | undefined {
  let workJoules = 0
  let hasPower = false

  for (let index = 1; index < records.length; index++) {
    const previous = records[index - 1]
    const current = records[index]

    if (
      previous?.timestamp === undefined ||
      current?.timestamp === undefined ||
      previous.power === undefined
    ) {
      continue
    }

    const seconds =
      (current.timestamp.getTime() -
        previous.timestamp.getTime()) /
      1000

    if (seconds <= 0) continue

    workJoules += previous.power * seconds
    hasPower = true
  }

  return hasPower
    ? workJoules / 1000
    : undefined
}

export function calculateNormalizedPower(
  records: ActivityRecord[],
): number | undefined {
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
  let fourthPowerSum = 0
  let rollingAverageCount = 0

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
      current.timestamp.getTime() - 30_000

    while (left <= right) {
      const oldest = powerRecords[left]

      if (
        oldest?.timestamp === undefined ||
        oldest.timestamp.getTime() > windowStart
      ) {
        break
      }

      rollingSum -= oldest.power ?? 0
      left++
    }

    const windowSize = right - left + 1

    if (windowSize === 0) {
      continue
    }

    const oldest = powerRecords[left]

    if (
      oldest?.timestamp === undefined ||
      current.timestamp.getTime() - oldest.timestamp.getTime() < 29_000
    ) {
      continue
    }

    const rollingAverage =
      rollingSum / windowSize

    fourthPowerSum += rollingAverage ** 4
    rollingAverageCount++
  }

  if (rollingAverageCount === 0) {
    return undefined
  }

  const fourthPowerAverage =
    fourthPowerSum / rollingAverageCount

  return fourthPowerAverage ** 0.25
}


export function calculateRangeStats(
  records: ActivityRecord[],
  start: number,
  end: number,
): ActivityRangeStats {
  const firstTimestamp = records.find(
    (record) => record.timestamp !== undefined,
  )?.timestamp

  if (firstTimestamp === undefined) {
    return {
      duration: 0,
      distance: 0,
      avgPower: undefined,
      avgHeartRate: undefined,
      avgCadence: undefined,
      avgSpeed: undefined,
      maxPower: undefined,
      workKj: undefined,
      normalizedPower: undefined,
    }
  }

  const selectedRecords = records.filter((record) => {
    if (record.timestamp === undefined) return false

    const elapsed =
      (record.timestamp.getTime() - firstTimestamp.getTime()) / 1000

    return elapsed >= start && elapsed <= end
  })

  const powerValues = selectedRecords.flatMap((record) =>
    record.power !== undefined ? [record.power] : [],
  )

  const firstDistance = selectedRecords.find(
    (record) => record.distance !== undefined,
  )?.distance

  const lastDistance = selectedRecords.findLast(
    (record) => record.distance !== undefined,
  )?.distance

  return {
    duration: Math.max(end - start, 0),

    distance:
      firstDistance !== undefined &&
        lastDistance !== undefined
        ? Math.max(lastDistance - firstDistance, 0)
        : 0,

    avgPower: average(powerValues),

    maxPower:
      powerValues.length > 0
        ? Math.max(...powerValues)
        : undefined,

    workKj: calculateWorkKj(selectedRecords),

    normalizedPower: calculateNormalizedPower(selectedRecords),

    avgHeartRate: average(
      selectedRecords.flatMap((record) =>
        record.heartRate !== undefined ? [record.heartRate] : [],
      ),
    ),

    avgCadence: average(
      selectedRecords.flatMap((record) =>
        record.cadence !== undefined ? [record.cadence] : [],
      ),
    ),

    avgSpeed: average(
      selectedRecords.flatMap((record) =>
        record.speed !== undefined ? [record.speed] : [],
      ),
    ),
  }
}

export function calculateIntensityFactor(
  normalizedPower: number | undefined,
  ftp: number,
): number | undefined {
  if (
    normalizedPower === undefined ||
    ftp <= 0
  ) {
    return undefined
  }

  return normalizedPower / ftp
}

export function calculateTrainingStressScore(
  durationSeconds: number,
  normalizedPower: number | undefined,
  ftp: number,
): number | undefined {
  const intensityFactor =
    calculateIntensityFactor(normalizedPower, ftp)

  if (
    normalizedPower === undefined ||
    intensityFactor === undefined ||
    ftp <= 0
  ) {
    return undefined
  }

  return (
    (durationSeconds *
      normalizedPower *
      intensityFactor) /
    (ftp * 3600)
  ) * 100
}

export function filterRecordsByElapsedRange(
  records: ActivityRecord[],
  start: number,
  end: number,
): ActivityRecord[] {
  const firstTimestamp = records.find(
    (record) => record.timestamp !== undefined,
  )?.timestamp

  if (firstTimestamp === undefined) {
    return []
  }

  return records.filter((record) => {
    if (record.timestamp === undefined) {
      return false
    }

    const elapsed =
      (record.timestamp.getTime() - firstTimestamp.getTime()) / 1000

    return elapsed >= start && elapsed <= end
  })
}
