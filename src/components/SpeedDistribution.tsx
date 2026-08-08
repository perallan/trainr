import type { ActivityRecord } from '../features/import/fitParser';
import { calculateSpeedDistribution } from '../lib/speedAnalysis';
import { MetricDistribution } from './MetricDistribution';

type SpeedDistributionProps = {
  records: ActivityRecord[]
}

export function SpeedDistribution({
  records,
}: SpeedDistributionProps) {
  const items = calculateSpeedDistribution(records)

  return (
    <MetricDistribution
      title="Speed distribution"
      description="Time spent in each speed range."
      items={items}
    />
  )
}
