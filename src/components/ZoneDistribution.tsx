import { formatDuration } from '../lib/format';

type ZoneDistributionItem = {
  zone: number
  name: string
  range: string
  seconds: number
  percentage: number
}

type ZoneDistributionProps = {
  title: string
  description: string
  zones: ZoneDistributionItem[]
}

export function ZoneDistribution({
  title,
  description,
  zones,
}: ZoneDistributionProps) {
  return (
    <section className="zone-distribution">
      <div className="zone-distribution__header">
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
        </div>
      </div>

      <div className="zone-distribution__list">
        {zones.map((zone) => (
          <div
            className="zone-distribution__row"
            key={zone.zone}
          >
            <div className="zone-distribution__label">
              <strong>Z{zone.zone}</strong>

              <div>
                <span>{zone.name}</span>
                <small>{zone.range}</small>
              </div>
            </div>

            <div className="zone-distribution__bar">
              <div
                className="zone-distribution__fill"
                style={{
                  width: `${zone.percentage}%`,
                }}
              />
            </div>

            <div className="zone-distribution__value">
              <strong>{formatDuration(zone.seconds)}</strong>
              <span>{zone.percentage.toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
