import { useState } from 'react';
import type { ActivityRecord, ParsedActivity } from '../features/import/fitParser';
import {
  calculateIntensityFactor,
  calculateRangeStats,
  calculateTrainingStressScore,
  filterRecordsByElapsedRange,
} from '../lib/activityAnalysis';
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
import { ActivityMap } from './ActivityMap';
import { CadenceDistribution } from './CadenceDistribution';
import { CadenceChart } from './charts/CadenceChart';
import { ElevationChart } from './charts/ElevationChart';
import { HeartRateChart } from './charts/HeartRateChart';
import { PowerChart } from './charts/PowerChart';
import { SpeedChart } from './charts/SpeedChart';
import { HeartRateZoneDistribution } from './HeartRateZoneDistribution';
import { PowerCurve } from './PowerCurve';
import { PowerCurveChart } from './PowerCurveChart';
import { PowerZoneDistribution } from './PowerZoneDistribution';
import { SpeedDistribution } from './SpeedDistribution';

type ActivitySummaryProps = {
  activity: ParsedActivity
  selectedRecords?: ActivityRecord[] | undefined
  hoveredElapsed?: number | null | undefined
}

export function ActivitySummary({
  activity,
}: ActivitySummaryProps) {
  const ftp = useSettingsStore((state) => state.ftp)

  const maxHeartRate = useSettingsStore(
    (state) => state.maxHeartRate,
  )
  const [hoveredElapsed, setHoveredElapsed] = useState<number | null>(null)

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
    selectedStats !== null
      ? calculateIntensityFactor(
        selectedStats.normalizedPower,
        ftp,
      )
      : undefined

  const trainingStressScore =
    selectedStats !== null
      ? calculateTrainingStressScore(
        selectedStats.duration,
        selectedStats.normalizedPower,
        ftp,
      )
      : undefined

  const selectedRecords =
    selectedRange !== null
      ? filterRecordsByElapsedRange(
        activity.records,
        selectedRange.start,
        selectedRange.end,
      )
      : activity.records

  return (
    <section className="activity-summary">
      <h2>Activity summary</h2>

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
                TSS
                <strong>
                  {trainingStressScore !== undefined
                    ? trainingStressScore.toFixed(1)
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
          <ActivityMap
            records={activity.records}
            selectedRecords={
              selectedRange !== null
                ? selectedRecords
                : undefined
            }
            hoveredElapsed={hoveredElapsed} />
        </div>

        <section className="analysis-section">
          <div className="analysis-section__header">
            <div>
              <span className="eyebrow">Cycling analysis</span>
              <h2>Power</h2>
              <p>
                Power profile, zones and best efforts for this activity.
              </p>
            </div>
          </div>

          <div className="charts">
            <div className="chart-card">
              <PowerChart
                records={activity.records}
                avgPower={activity.avgPower}
                onHoverElapsed={setHoveredElapsed}
              />
            </div>

            <div className="chart-card">
              <PowerZoneDistribution
                records={selectedRecords}
                ftp={ftp}
                label={
                  selectedRange !== null
                    ? `Selected interval ${formatElapsedTime(selectedRange.start)}–${formatElapsedTime(selectedRange.end)}`
                    : undefined
                }
              />
            </div>

            <div className="chart-card">
              <PowerCurve records={selectedRecords} />
            </div>

            <div className="chart-card">
              <PowerCurveChart
                records={selectedRecords}
                ftp={ftp}
              />
            </div>
          </div>
        </section>

        <div className="chart-card">
          <SpeedChart records={activity.records} />
        </div>

        <div className="chart-card">
          <SpeedDistribution records={selectedRecords} />
        </div>

        <div className="chart-card">
          <HeartRateChart
            records={activity.records}
            avgHeartRate={activity.avgHeartRate}
            onHoverElapsed={setHoveredElapsed}
          />
        </div>

        <div className="chart-card">
          <HeartRateZoneDistribution
            records={selectedRecords}
            maxHeartRate={maxHeartRate}
            label={
              selectedRange !== null
                ? `Selected interval ${formatElapsedTime(selectedRange.start)}–${formatElapsedTime(selectedRange.end)}`
                : undefined
            }
          />
        </div>

        <div className="chart-card">
          <CadenceChart
            records={activity.records}
            avgCadence={activity.avgCadence}
            onHoverElapsed={setHoveredElapsed}
          />
        </div>

        <div className="chart-card">
          <CadenceDistribution records={selectedRecords} />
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
            onHoverElapsed={setHoveredElapsed}
          />

        </div>
      </div>

    </section>
  )
}
