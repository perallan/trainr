import { useMemo } from 'react';
import type { ActivityRecord } from '../../features/import/fitParser';
import { getElapsedSeconds } from '../../lib/chart';
import { ActivityLineChart } from './ActivityLineChart';

type PowerChartProps = {
  records: ActivityRecord[]
  avgPower: number | undefined
  onHoverElapsed?: ((elapsed: number | null) => void) | undefined
}

export function PowerChart({
  records,
  avgPower,
  onHoverElapsed,
}: PowerChartProps) {
  const data = useMemo(() => {
    const firstTimestamp = records.find(
      (record) => record.timestamp !== undefined,
    )?.timestamp

    return records
      .filter(
        (record) =>
          record.timestamp !== undefined &&
          record.power !== undefined,
      )
      .map((record) => ({
        elapsed:
          firstTimestamp !== undefined
            ? getElapsedSeconds(record.timestamp!, firstTimestamp)
            : 0,
        value: record.power!,
      }))
  }, [records])

  return (
    <ActivityLineChart
      title="Power"
      data={data}
      unit="W"
      average={avgPower}
      onHoverElapsed={onHoverElapsed}
    />
  )
}
