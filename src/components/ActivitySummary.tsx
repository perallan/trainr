import { useState } from 'react';
import type { ParsedActivity } from '../features/import/fitParser';
import { calculateRangeStats } from '../lib/activityAnalysis';
import { formatElapsedTime } from '../lib/chart';
import {
  formatCadence,
  formatDistance,
  formatDuration,
  formatHeartRate,
  formatPower,
  formatSpeed
} from '../lib/format';
import { useSettingsStore } from '../stores/settingsStore';
import { CadenceChart } from './charts/CadenceChart';
import { ElevationChart } from './charts/ElevationChart';
import { HeartRateChart } from './charts/HeartRateChart';
import { PowerChart } from './charts/PowerChart';
import { SpeedChart } from './charts/SpeedChart';

type ActivitySummaryProps = {
  activity: ParsedActivity
}



export function ActivitySummary({
  activity,
}: ActivitySummaryProps) {
  const ftp = useSettingsStore((state) => state.ftp)
  const setFtp = useSettingsStore((state) => state.setFtp)
  const [chartResetKey, setChartResetKey] = useState(0)
  const [selectedRange, setSelectedRange] = useState<{
    start: number
    end: number
  } | null>(null)

  const selectedStats =
    selectedRange !== null
      ? calculateRangeStats(
        activity.records,
        selectedRange.start,
        selectedRange.end,
      )
      : null

  const intensityFactor =
    selectedStats?.normalizedPower !== undefined && ftp > 0
      ? selectedStats.normalizedPower / ftp
      : undefined


  return (
    <section className="activity-summary">
      <h2>Activity summary</h2>

      <div className="ftp-setting">
        <label htmlFor="ftp">FTP</label>

        <input
          id="ftp"
          type="number"
          min="1"
          value={ftp}
          onChange={(event) => {
            const value = Number(event.target.value)

            if (Number.isFinite(value) && value > 0) {
              setFtp(value)
            }
          }}
        />

        <span>W</span>
      </div>

      <div className="summary-grid">
        <section className="summary-card">
          <h3>Overview</h3>

          <p>
            <span>Sport</span>
            <strong>{activity.sport ?? '-'}</strong>
          </p>

          <p>
            <span>Distance</span>
            <strong>{formatDistance(activity.totalDistance)}</strong>
          </p>

          <p>
            <span>Timer time</span>
            <strong>{formatDuration(activity.totalTimerTime)}</strong>
          </p>

          <p>
            <span>Avg speed</span>
            <strong>{formatSpeed(activity.avgSpeed)}</strong>
          </p>
        </section>

        <section className="summary-card">
          <h3>Power</h3>

          <p>
            <span>Average</span>
            <strong>{formatPower(activity.avgPower)}</strong>
          </p>

          <p>
            <span>Normalized</span>
            <strong>{formatPower(activity.normalizedPower)}</strong>
          </p>

          <p>
            <span>Maximum</span>
            <strong>{formatPower(activity.maxPower)}</strong>
          </p>
        </section>

        <section className="summary-card">
          <h3>Heart rate</h3>

          <p>
            <span>Average</span>
            <strong>{formatHeartRate(activity.avgHeartRate)}</strong>
          </p>

          <p>
            <span>Maximum</span>
            <strong>{formatHeartRate(activity.maxHeartRate)}</strong>
          </p>
        </section>
      </div>
      <div className="charts" key={chartResetKey}>

        {selectedStats && selectedRange && (
          <section className="selection-summary">
            <div className="selection-header">
              <h3>Selected interval</h3>

              <span>
                {formatElapsedTime(selectedRange.start)}
                {' – '}
                {formatElapsedTime(selectedRange.end)}
              </span>
            </div>

            <div className="selection-stats">
              <span>
                Duration
                <strong>{formatDuration(selectedStats.duration)}</strong>
              </span>

              <span>
                Distance
                <strong>{formatDistance(selectedStats.distance)}</strong>
              </span>

              <span>
                Power
                <strong>{formatPower(selectedStats.avgPower)}</strong>
              </span>

              <span>
                Max power
                <strong>{formatPower(selectedStats.maxPower)}</strong>
              </span>

              <span>
                Normalized power
                <strong>
                  {formatPower(selectedStats.normalizedPower)}
                </strong>
              </span>

              <span>
                IF
                <strong>
                  {intensityFactor !== undefined
                    ? intensityFactor.toFixed(2)
                    : '-'}
                </strong>
              </span>

              <span>
                Work
                <strong>
                  {selectedStats.workKj !== undefined
                    ? `${Math.round(selectedStats.workKj)} kJ`
                    : '-'}
                </strong>
              </span>

              <span>
                Heart rate
                <strong>{formatHeartRate(selectedStats.avgHeartRate)}</strong>
              </span>

              <span>
                Cadence
                <strong>{formatCadence(selectedStats.avgCadence)}</strong>
              </span>

              <span>
                Speed
                <strong>{formatSpeed(selectedStats.avgSpeed)}</strong>
              </span>
            </div>
          </section>
        )}

        <div className="chart-card">
          <PowerChart
            records={activity.records}
            avgPower={activity.avgPower}
          />
        </div>

        <div className="chart-card">
          <SpeedChart records={activity.records} />
        </div>

        <div className="chart-card">
          <HeartRateChart
            records={activity.records}
            avgHeartRate={activity.avgHeartRate}
          />
        </div>

        <div className="chart-card">
          <CadenceChart
            records={activity.records}
            avgCadence={activity.avgCadence}
          />
        </div>

        <div className="chart-card">
          <ElevationChart
            records={activity.records}
            onRangeChange={(start, end) =>
              setSelectedRange({ start, end })
            }
            onResetZoom={() => {
              setSelectedRange(null)
              setChartResetKey((key) => key + 1)
            }}
          />

        </div>
      </div>

    </section>
  )
}
