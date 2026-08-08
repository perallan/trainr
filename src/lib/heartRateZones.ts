import type { ActivityRecord } from '../features/import/fitParser';

export type HeartRateZoneTime = HeartRateZone & {
  seconds: number
  percentage: number
}

export function getHeartRateZone(
  heartRate: number,
  zones: HeartRateZone[],
): HeartRateZone | undefined {
  return zones.find(
    (zone) =>
      heartRate >= zone.min &&
      heartRate <= zone.max,
  )
}

export function calculateHeartRateZoneTimes(
  records: ActivityRecord[],
  maxHeartRate: number,
): HeartRateZoneTime[] {
  const zones = calculateHeartRateZones(maxHeartRate)

  if (zones.length === 0) {
    return []
  }

  const secondsByZone = new Map<number, number>()

  for (const zone of zones) {
    secondsByZone.set(zone.zone, 0)
  }

  let totalSeconds = 0

  for (let index = 1; index < records.length; index++) {
    const previous = records[index - 1]
    const current = records[index]

    if (
      previous?.timestamp === undefined ||
      current?.timestamp === undefined ||
      previous.heartRate === undefined
    ) {
      continue
    }

    const seconds =
      (current.timestamp.getTime() -
        previous.timestamp.getTime()) /
      1000

    if (seconds <= 0) {
      continue
    }

    const zone = getHeartRateZone(
      previous.heartRate,
      zones,
    )

    if (zone === undefined) {
      continue
    }

    secondsByZone.set(
      zone.zone,
      (secondsByZone.get(zone.zone) ?? 0) + seconds,
    )

    totalSeconds += seconds
  }

  return zones.map((zone) => {
    const seconds = secondsByZone.get(zone.zone) ?? 0

    return {
      ...zone,
      seconds,
      percentage:
        totalSeconds > 0
          ? (seconds / totalSeconds) * 100
          : 0,
    }
  })
}

export type HeartRateZone = {
  zone: number
  name: string
  min: number
  max: number
}

export function calculateHeartRateZones(
  maxHeartRate: number,
): HeartRateZone[] {
  if (maxHeartRate <= 0) {
    return []
  }

  return [
    {
      zone: 1,
      name: 'Recovery',
      min: 0,
      max: Math.floor(maxHeartRate * 0.60),
    },
    {
      zone: 2,
      name: 'Endurance',
      min: Math.floor(maxHeartRate * 0.60) + 1,
      max: Math.floor(maxHeartRate * 0.70),
    },
    {
      zone: 3,
      name: 'Tempo',
      min: Math.floor(maxHeartRate * 0.70) + 1,
      max: Math.floor(maxHeartRate * 0.80),
    },
    {
      zone: 4,
      name: 'Threshold',
      min: Math.floor(maxHeartRate * 0.80) + 1,
      max: Math.floor(maxHeartRate * 0.90),
    },
    {
      zone: 5,
      name: 'Maximum',
      min: Math.floor(maxHeartRate * 0.90) + 1,
      max: maxHeartRate,
    },
  ]
}
