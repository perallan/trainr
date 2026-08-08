import { formatDuration } from '../lib/format';

type MetricDistributionItem = {
  label: string
  range: string
  seconds: number
  percentage: number
}

type MetricDistributionProps = {
  title: string
  description: string
  items: MetricDistributionItem[]
}

export function MetricDistribution({
  title,
  description,
  items,
}: MetricDistributionProps) {
  return (
    <section className="metric-distribution">
      <div className="metric-distribution__header">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>

      <div className="metric-distribution__list">
        {items.map((item) => (
          <div
            className="metric-distribution__row"
            key={item.label}
          >
            <div className="metric-distribution__label">
              <div>
                <span>{item.label}</span>
                <small>{item.range}</small>
              </div>
            </div>

            <div className="metric-distribution__bar">
              <div
                className="metric-distribution__fill"
                style={{
                  width: `${item.percentage}%`,
                }}
              />
            </div>

            <div className="metric-distribution__value">
              <strong>{formatDuration(item.seconds)}</strong>
              <span>{item.percentage.toFixed(1)}%</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
