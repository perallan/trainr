import type { ActivityRecord } from '../features/import/fitParser';
import { calculateHeartRateZoneTimes } from '../lib/heartRateZones';
import { ZoneDistribution } from './ZoneDistribution';

type HeartRateZoneDistributionProps = {
  records: ActivityRecord[]
  maxHeartRate: number
  label?: string | undefined
}

export function HeartRateZoneDistribution({
  records,
  maxHeartRate,
  label,
}: HeartRateZoneDistributionProps) {
  const zones =
    calculateHeartRateZoneTimes(records, maxHeartRate)

  return (
    <ZoneDistribution
      title="Heart rate zones"
      description={
        label ??
        `Time spent in each zone based on max heart rate ${maxHeartRate} bpm.`
      }
      zones={zones.map((zone) => ({
        zone: zone.zone,
        name: zone.name,
        range: `${zone.min}–${zone.max} bpm`,
        seconds: zone.seconds,
        percentage: zone.percentage,
      }))}
    />
  )
}
