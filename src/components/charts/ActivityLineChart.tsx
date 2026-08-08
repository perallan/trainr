import {
  Brush,
  CartesianGrid,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import {
  createHourTicks,
  formatElapsedTime,
} from '../../lib/chart';

import { useState } from 'react';

type ActivityLineChartPoint = {
  elapsed: number
  value: number
}

type ActivityLineChartProps = {
  title: string
  data: ActivityLineChartPoint[]
  unit: string
  average?: number | undefined
  averageLabel?: string
  showBrush?: boolean
  onRangeChange?: ((start: number, end: number) => void) | undefined
  onResetZoom?: (() => void) | undefined
  onHoverElapsed?: ((elapsed: number | null) => void) | undefined
}

export function ActivityLineChart({
  title,
  data,
  unit,
  average,
  averageLabel = 'Avg',
  showBrush = false,
  onRangeChange,
  onResetZoom,
  onHoverElapsed,
}: ActivityLineChartProps) {
  const maxElapsed = data.at(-1)?.elapsed ?? 0
  const hourTicks = createHourTicks(maxElapsed)
  const [brushRange, setBrushRange] = useState({
    startIndex: 0,
    endIndex: Math.max(data.length - 1, 0),
  })

  const selectedStart =
    data[brushRange.startIndex]?.elapsed ?? 0

  const selectedEnd =
    data[brushRange.endIndex]?.elapsed ?? 0

  const resetZoom = () => {
    onResetZoom?.()
  }

  return (
    <section>
      <div className="chart-header">
        <h3>{title}</h3>

        {showBrush && (
          <div className="chart-controls">
            <span className="chart-range">
              {formatElapsedTime(selectedStart)}
              {' – '}
              {formatElapsedTime(selectedEnd)}
            </span>

            <button
              type="button"
              className="chart-reset"
              onClick={resetZoom}
            >
              Reset zoom
            </button>
          </div>
        )}
      </div>

      <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
          <LineChart data={data} syncId="activity" syncMethod="value"
            onMouseMove={(state) => {
              const elapsed = state.activeLabel

              if (typeof elapsed === 'number') {
                onHoverElapsed?.(elapsed)
              }
            }}
            onMouseLeave={() => {
              onHoverElapsed?.(null)
            }}
          >
            <CartesianGrid
              stroke="rgba(255,255,255,0.08)"
              vertical={false}
            />

            <XAxis
              dataKey="elapsed"
              type="number"
              domain={[0, 'dataMax']}
              ticks={hourTicks}
              tickFormatter={(value) =>
                formatElapsedTime(Number(value))
              }
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8f9aa8', fontSize: 12 }}
            />

            <YAxis
              unit={` ${unit}`}
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#8f9aa8', fontSize: 12 }}
              width={64}
            />

            {average !== undefined && (
              <ReferenceLine
                y={average}
                stroke="rgba(255,255,255,0.35)"
                strokeDasharray="6 6"
                label={{
                  value: `${averageLabel} ${Math.round(average)} ${unit}`,
                  fill: '#b8c1cc',
                  fontSize: 12,
                  position: 'insideTopRight',
                }}
              />
            )}

            <Tooltip
              labelFormatter={(value) =>
                `Elapsed ${formatElapsedTime(Number(value))}`
              }
              formatter={(value) => [
                `${Math.round(Number(value))} ${unit}`,
                title,
              ]}
              contentStyle={{
                background: '#121820',
                border: '1px solid #2b3542',
                borderRadius: '10px',
                color: '#f5f7fa',
              }}
              labelStyle={{
                color: '#9ea9b7',
              }}
            />

            <Line
              type="monotone"
              dataKey="value"
              stroke="#f2f5f8"
              strokeWidth={1.5}
              dot={false}
              activeDot={{ r: 4 }}
              isAnimationActive={false}
            />

            {showBrush && (
              <Brush
                dataKey="elapsed"
                height={24}
                travellerWidth={6}
                fill="#0f151d"
                stroke="#2b3542"

                onChange={(range) => {
                  if (
                    range.startIndex !== undefined &&
                    range.endIndex !== undefined
                  ) {
                    setBrushRange({
                      startIndex: range.startIndex,
                      endIndex: range.endIndex,
                    })
                    const start = data[range.startIndex]?.elapsed
                    const end = data[range.endIndex]?.elapsed

                    if (start !== undefined && end !== undefined) {
                      onRangeChange?.(start, end)
                    }

                  }
                }}
                tickFormatter={(value) =>
                  formatElapsedTime(Number(value))
                }
              />
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}
