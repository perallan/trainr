import { useMemo } from 'react';
import type { ActivityRecord } from '../../features/import/fitParser';
import { getElapsedSeconds } from '../../lib/chart';
import { ActivityLineChart } from './ActivityLineChart';

type CadenceChartProps = {
  records: ActivityRecord[]
  avgCadence: number | undefined
}

export function CadenceChart({
  records,
  avgCadence,
}: CadenceChartProps) {
  const data = useMemo(() => {
    const firstTimestamp = records.find(
      (record) => record.timestamp !== undefined,
    )?.timestamp

    return records
      .filter(
        (record) =>
          record.timestamp !== undefined &&
          record.cadence !== undefined,
      )
      .map((record) => ({
        elapsed:
          firstTimestamp !== undefined
            ? getElapsedSeconds(record.timestamp!, firstTimestamp)
            : 0,
        value: record.cadence!,
      }))
  }, [records])

  return (
    <ActivityLineChart
      title="Cadence"
      data={data}
      unit="rpm"
      average={avgCadence}
    />
  )
}
