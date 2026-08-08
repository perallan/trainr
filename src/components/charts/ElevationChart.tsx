import { useMemo } from 'react';
import type { ActivityRecord } from '../../features/import/fitParser';
import { getElapsedSeconds } from '../../lib/chart';
import { ActivityLineChart } from './ActivityLineChart';

type ElevationChartProps = {
  records: ActivityRecord[]
  onRangeChange?: ((start: number, end: number) => void) | undefined
  onResetZoom?: (() => void) | undefined
  onHoverElapsed?: ((elapsed: number | null) => void) | undefined
}

export function ElevationChart({
  records,
  onRangeChange,
  onResetZoom,
  onHoverElapsed,
}: ElevationChartProps) {
  const data = useMemo(() => {
    const firstTimestamp = records.find(
      (record) => record.timestamp !== undefined,
    )?.timestamp

    return records
      .filter(
        (record) =>
          record.timestamp !== undefined &&
          record.altitude !== undefined,
      )
      .map((record) => ({
        elapsed:
          firstTimestamp !== undefined
            ? getElapsedSeconds(record.timestamp!, firstTimestamp)
            : 0,
        value: record.altitude!,
      }))
  }, [records])

  return (
    <ActivityLineChart
      title="Elevation"
      data={data}
      unit="m"
      showBrush
      onRangeChange={onRangeChange}
      onResetZoom={onResetZoom}
      onHoverElapsed={onHoverElapsed}
    />
  )
}
