import type { ActivityRecord } from '../features/import/fitParser';
import { calculatePowerZoneTimes } from '../lib/powerZones';
import { ZoneDistribution } from './ZoneDistribution';

type PowerZoneDistributionProps = {
  records: ActivityRecord[]
  ftp: number
  label?: string | undefined
}

export function PowerZoneDistribution({
  records,
  ftp,
  label,
}: PowerZoneDistributionProps) {
  const zones = calculatePowerZoneTimes(records, ftp)

  return (
    <ZoneDistribution
      title="Power zones"
      description={
        label ??
        `Time spent in each zone based on FTP ${ftp} W.`
      }
      zones={zones.map((zone) => ({
        zone: zone.zone,
        name: zone.name,
        range:
          zone.max !== undefined
            ? `${zone.min}–${zone.max} W`
            : `${zone.min}+ W`,
        seconds: zone.seconds,
        percentage: zone.percentage,
      }))}
    />
  )
}
