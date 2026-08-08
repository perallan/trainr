import type { ActivityRecord } from '../features/import/fitParser';

export type CadenceBucket = {
  label: string
  range: string
  seconds: number
  percentage: number
}

const CADENCE_BUCKETS = [
  { label: 'Coasting', range: '0 rpm', min: 0, max: 0 },
  { label: 'Low', range: '1–69 rpm', min: 1, max: 69 },
  { label: 'Steady', range: '70–79 rpm', min: 70, max: 79 },
  { label: 'Optimal', range: '80–89 rpm', min: 80, max: 89 },
  { label: 'High', range: '90–99 rpm', min: 90, max: 99 },
  { label: 'Fast', range: '100+ rpm', min: 100, max: Infinity },
]

export function calculateCadenceDistribution(
  records: ActivityRecord[],
): CadenceBucket[] {
  const secondsByBucket = CADENCE_BUCKETS.map(() => 0)
  let totalSeconds = 0

  for (let index = 1; index < records.length; index++) {
    const previous = records[index - 1]
    const current = records[index]

    if (
      previous?.timestamp === undefined ||
      current?.timestamp === undefined ||
      previous.cadence === undefined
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

    const bucketIndex = CADENCE_BUCKETS.findIndex(
      (bucket) =>
        previous.cadence! >= bucket.min &&
        previous.cadence! <= bucket.max,
    )

    if (bucketIndex === -1) {
      continue
    }

    secondsByBucket[bucketIndex] =
      (secondsByBucket[bucketIndex] ?? 0) + seconds
    totalSeconds += seconds
  }

  return CADENCE_BUCKETS.map((bucket, index) => ({
    label: bucket.label,
    range: bucket.range,
    seconds: secondsByBucket[index] ?? 0,
    percentage:
      totalSeconds > 0
        ? ((secondsByBucket[index] ?? 0) / totalSeconds) * 100
        : 0,
  }))
}
