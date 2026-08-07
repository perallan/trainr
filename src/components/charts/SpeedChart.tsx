import { useMemo } from 'react';
import type { ActivityRecord } from '../../features/import/fitParser';
import { getElapsedSeconds } from '../../lib/chart';
import { ActivityLineChart } from './ActivityLineChart';

type SpeedChartProps = {
  records: ActivityRecord[]
}

export function SpeedChart({
  records,
}: SpeedChartProps) {
  const data = useMemo(() => {
    const firstTimestamp = records.find(
      (record) => record.timestamp !== undefined,
    )?.timestamp

    return records
      .filter(
        (record) =>
          record.timestamp !== undefined &&
          record.speed !== undefined,
      )
      .map((record) => ({
        elapsed:
          firstTimestamp !== undefined
            ? getElapsedSeconds(record.timestamp!, firstTimestamp)
            : 0,
        value: record.speed!,
      }))
  }, [records])
  return (
    <ActivityLineChart
      title="Speed"
      data={data}
      unit="km/h"
    />
  )
}
