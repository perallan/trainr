import { describe, expect, it } from 'vitest';
import { ActivityRecord } from '../features/import/fitParser';
import {
  calculateHeartRateZones,
  calculateHeartRateZoneTimes,
  getHeartRateZone,
} from './heartRateZones';

describe('calculateHeartRateZones', () => {
  it('calculates five heart rate zones', () => {
    const zones = calculateHeartRateZones(180)

    expect(zones).toHaveLength(5)

    expect(zones[0]).toEqual({
      zone: 1,
      name: 'Recovery',
      min: 0,
      max: 108,
    })

    expect(zones[4]).toEqual({
      zone: 5,
      name: 'Maximum',
      min: 163,
      max: 180,
    })
  })

  it('returns no zones for invalid max heart rate', () => {
    expect(calculateHeartRateZones(0)).toEqual([])
  })
})

describe('getHeartRateZone', () => {
  it('finds the correct heart rate zone', () => {
    const zones = calculateHeartRateZones(180)

    expect(getHeartRateZone(100, zones)?.zone).toBe(1)
    expect(getHeartRateZone(120, zones)?.zone).toBe(2)
    expect(getHeartRateZone(140, zones)?.zone).toBe(3)
    expect(getHeartRateZone(155, zones)?.zone).toBe(4)
    expect(getHeartRateZone(170, zones)?.zone).toBe(5)
  })
})

describe('calculateHeartRateZoneTimes', () => {
  it('calculates time spent in each heart rate zone', () => {
    const start = new Date('2026-01-01T10:00:00Z')

    const records: ActivityRecord[] = [
      {
        timestamp: start,
        heartRate: 100,
        power: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 10_000),
        heartRate: 120,
        power: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 30_000),
        heartRate: 155,
        power: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 60_000),
        heartRate: 155,
        power: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
    ]

    const result =
      calculateHeartRateZoneTimes(records, 180)

    expect(result[0]?.seconds).toBe(10)
    expect(result[1]?.seconds).toBe(20)
    expect(result[3]?.seconds).toBe(30)

    expect(result[0]?.percentage).toBeCloseTo(16.67, 1)
    expect(result[1]?.percentage).toBeCloseTo(33.33, 1)
    expect(result[3]?.percentage).toBeCloseTo(50, 1)
  })
})
