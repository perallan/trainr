import type { ActivityRecord } from '../features/import/fitParser';
import { calculateCadenceDistribution } from '../lib/cadenceAnalysis';
import { MetricDistribution } from './MetricDistribution';

type CadenceDistributionProps = {
  records: ActivityRecord[]
}

export function CadenceDistribution({
  records,
}: CadenceDistributionProps) {
  const items = calculateCadenceDistribution(records)

  return (
    <MetricDistribution
      title="Cadence distribution"
      description="Time spent in each cadence range."
      items={items}
    />
  )
}
