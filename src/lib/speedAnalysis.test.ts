import { describe, expect, it } from 'vitest';
import type { ActivityRecord } from '../features/import/fitParser';
import { calculateSpeedDistribution } from './speedAnalysis';

function createRecord(
  start: Date,
  seconds: number,
  speedKmh: number,
): ActivityRecord {
  return {
    timestamp: new Date(start.getTime() + seconds * 1000),
    speed: speedKmh / 3.6,
    heartRate: undefined,
    cadence: undefined,
    power: undefined,
    altitude: undefined,
    distance: undefined,
    latitude: undefined,
    longitude: undefined,
  }
}

describe('calculateSpeedDistribution', () => {
  it('calculates time spent in speed buckets', () => {
    const start = new Date('2026-01-01T10:00:00Z')

    const records: ActivityRecord[] = [
      createRecord(start, 0, 0),
      createRecord(start, 10, 15),
      createRecord(start, 30, 25),
      createRecord(start, 60, 35),
      createRecord(start, 100, 55),
      createRecord(start, 150, 55),
    ]

    const result = calculateSpeedDistribution(records)

    expect(
      result.find((bucket) => bucket.label === 'Stopped')?.seconds,
    ).toBe(10)

    expect(
      result.find((bucket) => bucket.label === 'Easy')?.seconds,
    ).toBe(20)

    expect(
      result.find((bucket) => bucket.label === 'Cruising')?.seconds,
    ).toBe(30)

    expect(
      result.find((bucket) => bucket.label === 'Fast')?.seconds,
    ).toBe(40)

    expect(
      result.find((bucket) => bucket.label === 'Flying')?.seconds,
    ).toBe(50)
  })

  it('calculates percentages from total recorded time', () => {
    const start = new Date('2026-01-01T10:00:00Z')

    const records: ActivityRecord[] = [
      createRecord(start, 0, 10),
      createRecord(start, 30, 25),
      createRecord(start, 60, 35),
      createRecord(start, 120, 35),
    ]

    const result = calculateSpeedDistribution(records)

    expect(
      result.find((bucket) => bucket.label === 'Easy')?.percentage,
    ).toBeCloseTo(25, 1)

    expect(
      result.find((bucket) => bucket.label === 'Cruising')?.percentage,
    ).toBeCloseTo(25, 1)

    expect(
      result.find((bucket) => bucket.label === 'Fast')?.percentage,
    ).toBeCloseTo(50, 1)
  })

  it('returns zero time and percentage when no speed data exists', () => {
    const records: ActivityRecord[] = [
      {
        timestamp: new Date('2026-01-01T10:00:00Z'),
        speed: undefined,
        heartRate: undefined,
        cadence: undefined,
        power: undefined,
        altitude: undefined,
        distance: undefined,
        latitude: undefined,
        longitude: undefined,
      },
    ]

    const result = calculateSpeedDistribution(records)

    expect(
      result.every(
        (bucket) =>
          bucket.seconds === 0 &&
          bucket.percentage === 0,
      ),
    ).toBe(true)
  })
})
