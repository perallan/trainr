import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import type { ActivityRecord } from '../features/import/fitParser';
import { calculatePowerCurve } from '../lib/powerCurve';

type PowerCurveChartProps = {
  records: ActivityRecord[]
  ftp: number
}

function formatDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`
  }

  if (seconds < 3600) {
    return `${seconds / 60}m`
  }

  return `${seconds / 3600}h`
}

export function PowerCurveChart({
  records, ftp,
}: PowerCurveChartProps) {
  const data = calculatePowerCurve(records)
    .filter((point) => point.power !== undefined)
    .map((point) => ({
      duration: point.duration,
      power: point.power!,
      label: formatDuration(point.duration),
    }))

  return (
    <section className="power-curve-chart">
      <div className="power-curve__header">
        <div>
          <h3>Power curve</h3>
          <p>Best average power by duration.</p>
        </div>
      </div>

      <div className="power-curve-chart__canvas">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid
              stroke="rgba(255,255,255,0.08)"
              vertical={false}
            />

            <XAxis
              dataKey="duration"
              type="number"
              scale="log"
              domain={['dataMin', 'dataMax']}
              ticks={[5, 15, 30, 60, 300, 1200, 3600]}
              tickFormatter={formatDuration}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              dataKey="power"
              type="number"
              unit=" W"
              axisLine={false}
              tickLine={false}
              width={68}
            />

            <ReferenceLine
              y={ftp}
              stroke="rgba(255,255,255,0.35)"
              strokeDasharray="5 5"
              label={{
                value: `FTP ${ftp} W`,
                position: 'insideTopRight',
                fill: '#8f9aa8',
                fontSize: 12,
              }}
            />

            <Tooltip
              labelFormatter={(value) =>
                formatDuration(Number(value))
              }
              formatter={(value) => [
                `${Math.round(Number(value))} W`,
                'Power',
              ]}
              contentStyle={{
                background: '#121820',
                border: '1px solid #2b3542',
                borderRadius: 10,
              }}
            />

            <Line
              type="monotone"
              dataKey="power"
              stroke="rgba(255,255,255,0.82)"
              strokeWidth={2}
              dot={{
                r: 3,
                fill: '#121820',
                stroke: 'rgba(255,255,255,0.9)',
                strokeWidth: 2,
              }}
              activeDot={{ r: 5 }}
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
