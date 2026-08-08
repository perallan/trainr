import { describe, expect, it } from 'vitest';
import {
  calculatePowerZones,
  calculatePowerZoneTimes,
  getPowerZone,
} from './powerZones';

describe('calculatePowerZones', () => {
  it('calculates seven power zones from FTP', () => {
    const zones = calculatePowerZones(300)

    expect(zones).toHaveLength(7)

    expect(zones[0]).toEqual({
      zone: 1,
      name: 'Active recovery',
      min: 0,
      max: 165,
    })

    expect(zones[3]).toEqual({
      zone: 4,
      name: 'Threshold',
      min: 271,
      max: 315,
    })

    expect(zones[6]).toEqual({
      zone: 7,
      name: 'Neuromuscular',
      min: 451,
      max: undefined,
    })
  })

  it('returns no zones for invalid FTP', () => {
    expect(calculatePowerZones(0)).toEqual([])
  })
})

describe('getPowerZone', () => {
  it('finds the correct zone for a power value', () => {
    const zones = calculatePowerZones(300)

    expect(getPowerZone(150, zones)?.zone).toBe(1)
    expect(getPowerZone(200, zones)?.zone).toBe(2)
    expect(getPowerZone(300, zones)?.zone).toBe(4)
    expect(getPowerZone(500, zones)?.zone).toBe(7)
  })
})

describe('calculatePowerZoneTimes', () => {
  it('calculates time spent in each power zone', () => {
    const start = new Date('2026-01-01T10:00:00Z')

    const records = [
      {
        timestamp: start,
        power: 100,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 10_000),
        power: 200,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 30_000),
        power: 300,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 60_000),
        power: 300,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
    ]

    const result = calculatePowerZoneTimes(records, 300)

    expect(result[0]?.seconds).toBe(10)
    expect(result[1]?.seconds).toBe(20)
    expect(result[3]?.seconds).toBe(30)

    expect(result[0]?.percentage).toBeCloseTo(16.67, 1)
    expect(result[1]?.percentage).toBeCloseTo(33.33, 1)
    expect(result[3]?.percentage).toBeCloseTo(50, 1)
  })
})
