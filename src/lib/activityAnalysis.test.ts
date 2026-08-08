import { describe, expect, it } from 'vitest';
import type { ActivityRecord } from '../features/import/fitParser';
import {
  calculateIntensityFactor,
  calculateNormalizedPower,
  calculateRangeStats,
  calculateTrainingStressScore,
  filterRecordsByElapsedRange,
} from './activityAnalysis';

const start = new Date('2026-01-01T10:00:00Z')

const records: ActivityRecord[] = [
  {
    timestamp: new Date(start.getTime() + 0 * 1000),
    heartRate: 100,
    cadence: 80,
    power: 200,
    speed: 10,
    altitude: 100,
    distance: 0,
    latitude: undefined,
    longitude: undefined,
  },
  {
    timestamp: new Date(start.getTime() + 60 * 1000),
    heartRate: 110,
    cadence: 82,
    power: 220,
    speed: 11,
    altitude: 110,
    distance: 600,
    latitude: undefined,
    longitude: undefined,
  },
  {
    timestamp: new Date(start.getTime() + 120 * 1000),
    heartRate: 120,
    cadence: 84,
    power: 240,
    speed: 12,
    altitude: 120,
    distance: 1300,
    latitude: undefined,
    longitude: undefined,
  },
]

describe('calculateRangeStats', () => {
  it('calculates stats for a selected range', () => {
    const stats = calculateRangeStats(records, 0, 120)

    expect(stats.duration).toBe(120)
    expect(stats.distance).toBe(1300)
    expect(stats.avgPower).toBe(220)
    expect(stats.maxPower).toBe(240)
    expect(stats.workKj).toBe(25.2)
    expect(stats.avgHeartRate).toBe(110)
    expect(stats.avgCadence).toBe(82)
    expect(stats.avgSpeed).toBe(11)
  })
})

it('uses only records inside the selected range', () => {
  const stats = calculateRangeStats(records, 60, 120)

  expect(stats.duration).toBe(60)
  expect(stats.distance).toBe(700)
  expect(stats.avgPower).toBe(230)
  expect(stats.maxPower).toBe(240)
  expect(stats.workKj).toBe(13.2)
  expect(stats.avgHeartRate).toBe(115)
  expect(stats.avgCadence).toBe(83)
  expect(stats.avgSpeed).toBe(11.5)
})

it('handles a range with no matching records', () => {
  const stats = calculateRangeStats(records, 500, 600)

  expect(stats.duration).toBe(100)
  expect(stats.distance).toBe(0)
  expect(stats.avgPower).toBeUndefined()
  expect(stats.avgHeartRate).toBeUndefined()
})

it('calculates normalized power for constant power', () => {
  const records: ActivityRecord[] = Array.from(
    { length: 60 },
    (_, index) => ({
      timestamp: new Date(
        start.getTime() + index * 1000,
      ),
      power: 200,
      heartRate: undefined,
      cadence: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    }),
  )

  expect(
    calculateNormalizedPower(records),
  ).toBeCloseTo(200)
})

it('gives higher normalized power for variable power', () => {
  const records: ActivityRecord[] = Array.from(
    { length: 120 },
    (_, index) => ({
      timestamp: new Date(
        start.getTime() + index * 1000,
      ),
      power: index % 20 < 10 ? 100 : 300,
      heartRate: undefined,
      cadence: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    }),
  )

  const normalizedPower =
    calculateNormalizedPower(records)

  expect(normalizedPower).toBeDefined()
  expect(normalizedPower!).toBeGreaterThan(200)
})

describe('calculateIntensityFactor', () => {
  it('calculates IF from normalized power and FTP', () => {
    expect(
      calculateIntensityFactor(250, 300),
    ).toBeCloseTo(0.8333, 4)
  })

  it('returns undefined for invalid FTP', () => {
    expect(
      calculateIntensityFactor(250, 0),
    ).toBeUndefined()
  })
})

describe('calculateTrainingStressScore', () => {
  it('returns 100 TSS for one hour at FTP', () => {
    expect(
      calculateTrainingStressScore(
        3600,
        300,
        300,
      ),
    ).toBeCloseTo(100)
  })

  it('returns undefined when normalized power is missing', () => {
    expect(
      calculateTrainingStressScore(
        3600,
        undefined,
        300,
      ),
    ).toBeUndefined()
  })
})

describe('filterRecordsByElapsedRange', () => {
  it('returns records inside the selected elapsed range', () => {
    const start = new Date('2026-01-01T10:00:00Z')

    const records = [
      {
        timestamp: start,
        power: 100,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: 0,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 30_000),
        power: 150,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: 300,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 60_000),
        power: 200,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: 600,
        latitude: undefined,
        longitude: undefined,
      },
      {
        timestamp: new Date(start.getTime() + 90_000),
        power: 250,
        heartRate: undefined,
        cadence: undefined,
        speed: undefined,
        altitude: undefined,
        distance: 900,
        latitude: undefined,
        longitude: undefined,
      },
    ]

    const result = filterRecordsByElapsedRange(
      records,
      30,
      60,
    )

    expect(result).toHaveLength(2)
    expect(result[0]?.power).toBe(150)
    expect(result[1]?.power).toBe(200)
  })
})

it('returns an empty array when no timestamps exist', () => {
  const records = [
    {
      timestamp: undefined,
      power: 200,
      heartRate: undefined,
      cadence: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    },
  ]

  expect(
    filterRecordsByElapsedRange(records, 0, 60),
  ).toEqual([])
})
