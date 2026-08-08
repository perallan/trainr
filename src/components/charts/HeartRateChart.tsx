import { useMemo } from 'react';
import type { ActivityRecord } from '../../features/import/fitParser';
import { getElapsedSeconds } from '../../lib/chart';
import { ActivityLineChart } from './ActivityLineChart';

type HeartRateChartProps = {
  records: ActivityRecord[]
  avgHeartRate: number | undefined
  onHoverElapsed?: ((elapsed: number | null) => void) | undefined
}

export function HeartRateChart({
  records,
  avgHeartRate,
  onHoverElapsed
}: HeartRateChartProps) {
  const data = useMemo(() => {
    const firstTimestamp = records.find(
      (record) => record.timestamp !== undefined,
    )?.timestamp

    return records
      .filter(
        (record) =>
          record.timestamp !== undefined &&
          record.heartRate !== undefined,
      )
      .map((record) => ({
        elapsed:
          firstTimestamp !== undefined
            ? getElapsedSeconds(record.timestamp!, firstTimestamp)
            : 0,
        value: record.heartRate!,
      }))
  }, [records])
  return (
    <ActivityLineChart
      title="Heart rate"
      data={data}
      unit="bpm"
      average={avgHeartRate}
      onHoverElapsed={onHoverElapsed}
    />
  )
}
