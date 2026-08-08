import type { ActivityRecord } from '../features/import/fitParser';

export type SpeedBucket = {
  label: string
  range: string
  seconds: number
  percentage: number
}

const SPEED_BUCKETS = [
  { label: 'Stopped', range: '< 1 km/h', min: 0, max: 1 },
  { label: 'Easy', range: '1–19 km/h', min: 1, max: 20 },
  { label: 'Cruising', range: '20–29 km/h', min: 20, max: 30 },
  { label: 'Fast', range: '30–39 km/h', min: 30, max: 40 },
  { label: 'Very fast', range: '40–49 km/h', min: 40, max: 50 },
  { label: 'Flying', range: '50+ km/h', min: 50, max: Infinity },
]

export function calculateSpeedDistribution(
  records: ActivityRecord[],
): SpeedBucket[] {
  const secondsByBucket = SPEED_BUCKETS.map(() => 0)
  let totalSeconds = 0

  for (let index = 1; index < records.length; index++) {
    const previous = records[index - 1]
    const current = records[index]

    if (
      previous?.timestamp === undefined ||
      current?.timestamp === undefined ||
      previous.speed === undefined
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

    const speedKmh = previous.speed * 3.6

    const bucketIndex = SPEED_BUCKETS.findIndex(
      (bucket) =>
        speedKmh >= bucket.min &&
        speedKmh < bucket.max,
    )

    if (bucketIndex === -1) {
      continue
    }

    secondsByBucket[bucketIndex] =
      (secondsByBucket[bucketIndex] ?? 0) + seconds
    totalSeconds += seconds
  }

  return SPEED_BUCKETS.map((bucket, index) => ({
    label: bucket.label,
    range: bucket.range,
    seconds: secondsByBucket[index] ?? 0,
    percentage:
      totalSeconds > 0
        ? ((secondsByBucket[index] ?? 0) / totalSeconds) * 100
        : 0,
  }))
}
