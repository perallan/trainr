import type { ActivityRecord } from '../features/import/fitParser';
import { calculatePowerCurve } from '../lib/powerCurve';

type PowerCurveProps = {
  records: ActivityRecord[]
}

function formatPowerCurveDuration(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`
  }

  if (seconds < 3600) {
    return `${seconds / 60}m`
  }

  return `${seconds / 3600}h`
}

export function PowerCurve({
  records,
}: PowerCurveProps) {
  const curve = calculatePowerCurve(records)

  return (
    <section className="power-curve">
      <div className="power-curve__header">
        <div>
          <h3>Best efforts</h3>
          <p>Best average power for selected durations.</p>
        </div>
      </div>

      <div className="power-curve__grid">
        {curve.map((point) => (
          <div
            className="power-curve__item"
            key={point.duration}
          >
            <span>
              {formatPowerCurveDuration(point.duration)}
            </span>

            <strong>
              {point.power !== undefined
                ? `${Math.round(point.power)} W`
                : '-'}
            </strong>
          </div>
        ))}
      </div>
    </section>
  )
}
