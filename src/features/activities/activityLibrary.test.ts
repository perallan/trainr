import { describe, expect, it } from 'vitest';
import type { ParsedActivity } from '../import/fitParser';
import { createStoredActivity } from './activityLibrary';

describe('createStoredActivity', () => {
  it('creates a stored activity with summary metadata', () => {
    const activity: ParsedActivity = {
      sport: 'cycling',
      subSport: 'road',
      startTime: new Date('2026-08-09T10:00:00Z'),
      totalDistance: 100_000,
      totalTimerTime: 10_800,
      totalElapsedTime: 11_000,
      avgHeartRate: 135,
      maxHeartRate: 170,
      avgPower: 220,
      maxPower: 900,
      normalizedPower: 245,
      avgCadence: 84,
      maxCadence: 110,
      avgSpeed: 9.26,
      maxSpeed: 20,
      totalAscent: 1200,
      totalDescent: 1200,
      records: [],
    }

    const stored = createStoredActivity(
      activity,
      'Sunday Ride.fit',
    )

    expect(stored.summary.id).toBeTruthy()
    expect(stored.summary.name).toBe('Sunday Ride')
    expect(stored.summary.sport).toBe('cycling')
    expect(stored.summary.distance).toBe(100_000)
    expect(stored.summary.avgPower).toBe(220)

    expect(stored.activity).toBe(activity)
  })
})
