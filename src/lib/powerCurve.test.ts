import { describe, expect, it } from 'vitest';
import type { ActivityRecord } from '../features/import/fitParser';
import {
  calculateBestAveragePower,
  calculatePowerCurve,
} from './powerCurve';

function createPowerRecords(
  powers: number[],
): ActivityRecord[] {
  const start = new Date('2026-01-01T10:00:00Z')

  return powers.map((power, index) => ({
    timestamp: new Date(
      start.getTime() + index * 1000,
    ),
    power,
    heartRate: undefined,
    cadence: undefined,
    speed: undefined,
    altitude: undefined,
    distance: undefined,
    latitude: undefined,
    longitude: undefined,
  }))
}

describe('calculateBestAveragePower', () => {
  it('finds the best 5 second average power', () => {
    const records = createPowerRecords([
      100,
      100,
      100,
      100,
      100,
      300,
      320,
      340,
      360,
      380,
      100,
      100,
    ])

    expect(
      calculateBestAveragePower(records, 5),
    ).toBe(340)
  })

  it('finds the best 60 second average power', () => {
    const records = createPowerRecords([
      ...Array(60).fill(200),
      ...Array(60).fill(300),
      ...Array(60).fill(150),
    ])

    expect(
      calculateBestAveragePower(records, 60),
    ).toBe(300)
  })

  it('returns undefined when the activity is too short', () => {
    const records = createPowerRecords([
      200,
      220,
      240,
    ])

    expect(
      calculateBestAveragePower(records, 5),
    ).toBeUndefined()
  })

  it('returns undefined for an invalid duration', () => {
    const records = createPowerRecords([200, 220])

    expect(
      calculateBestAveragePower(records, 0),
    ).toBeUndefined()
  })
})

describe('calculatePowerCurve', () => {
  it('calculates best power for all configured durations', () => {
    const records = createPowerRecords([
      ...Array(60).fill(200),
      ...Array(60).fill(300),
      ...Array(60).fill(150),
    ])

    const curve = calculatePowerCurve(records)

    expect(curve).toHaveLength(7)

    expect(curve.find(
      (point) => point.duration === 5,
    )?.power).toBe(300)

    expect(curve.find(
      (point) => point.duration === 60,
    )?.power).toBe(300)

    expect(curve.find(
      (point) => point.duration === 300,
    )?.power).toBeUndefined()
  })
})
