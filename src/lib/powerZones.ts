import type { ActivityRecord } from '../features/import/fitParser';

export type PowerZoneTime = PowerZone & {
  seconds: number
  percentage: number
}

export function getPowerZone(
  power: number,
  zones: PowerZone[],
): PowerZone | undefined {
  return zones.find((zone) => {
    if (zone.max === undefined) {
      return power >= zone.min
    }

    return power >= zone.min && power <= zone.max
  })
}

export type PowerZone = {
  zone: number
  name: string
  min: number
  max: number | undefined
}

export function calculatePowerZoneTimes(
  records: ActivityRecord[],
  ftp: number,
): PowerZoneTime[] {
  const zones = calculatePowerZones(ftp)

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
      previous.power === undefined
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

    const zone = getPowerZone(previous.power, zones)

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

export function calculatePowerZones(ftp: number): PowerZone[] {
  if (ftp <= 0) {
    return []
  }

  return [
    {
      zone: 1,
      name: 'Active recovery',
      min: 0,
      max: Math.floor(ftp * 0.55),
    },
    {
      zone: 2,
      name: 'Endurance',
      min: Math.floor(ftp * 0.55) + 1,
      max: Math.floor(ftp * 0.75),
    },
    {
      zone: 3,
      name: 'Tempo',
      min: Math.floor(ftp * 0.75) + 1,
      max: Math.floor(ftp * 0.90),
    },
    {
      zone: 4,
      name: 'Threshold',
      min: Math.floor(ftp * 0.90) + 1,
      max: Math.floor(ftp * 1.05),
    },
    {
      zone: 5,
      name: 'VO₂ max',
      min: Math.floor(ftp * 1.05) + 1,
      max: Math.floor(ftp * 1.20),
    },
    {
      zone: 6,
      name: 'Anaerobic capacity',
      min: Math.floor(ftp * 1.20) + 1,
      max: Math.floor(ftp * 1.50),
    },
    {
      zone: 7,
      name: 'Neuromuscular',
      min: Math.floor(ftp * 1.50) + 1,
      max: undefined,
    },
  ]
}
