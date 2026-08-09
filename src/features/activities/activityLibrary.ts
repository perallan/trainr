import type { ParsedActivity } from '../import/fitParser';

export type ActivitySummaryData = {
  id: string
  sourceKey: string
  name: string
  sport: string | undefined
  startTime: Date | undefined
  distance: number | undefined
  duration: number | undefined
  avgPower: number | undefined
  normalizedPower: number | undefined
  avgHeartRate: number | undefined
}

export type StoredActivity = {
  summary: ActivitySummaryData
  activity: ParsedActivity
}

export function createActivitySourceKey(
  activity: ParsedActivity,
): string {
  return [
    activity.startTime?.toISOString() ?? 'unknown',
    activity.totalDistance ?? 'unknown',
    activity.totalTimerTime ?? 'unknown',
  ].join(':')
}

export function createStoredActivity(
  activity: ParsedActivity,
  fileName: string,
): StoredActivity {
  const id = crypto.randomUUID()
  const sourceKey = createActivitySourceKey(activity)

  return {
    summary: {
      id,
      sourceKey,
      name: fileName.replace(/\.fit$/i, ''),
      sport: activity.sport,
      startTime: activity.startTime,
      distance: activity.totalDistance,
      duration: activity.totalTimerTime,
      avgPower: activity.avgPower,
      normalizedPower: activity.normalizedPower,
      avgHeartRate: activity.avgHeartRate,
    },

    activity,
  }
}
