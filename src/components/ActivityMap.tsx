import {
  CircleMarker,
  MapContainer,
  Polyline,
  TileLayer,
  Tooltip
} from 'react-leaflet';
import type { ActivityRecord } from '../features/import/fitParser';
import { formatElapsedTime } from '../lib/chart';
import { formatElevation, formatHeartRate, formatPower, formatSpeed } from '../lib/format';

type ActivityMapProps = {
  records: ActivityRecord[]
  selectedRecords?: ActivityRecord[] | undefined
  hoveredElapsed?: number | null | undefined
}

export function ActivityMap({
  records, selectedRecords, hoveredElapsed,
}: ActivityMapProps) {
  const positions = records
    .filter(
      (record) =>
        record.latitude !== undefined &&
        record.longitude !== undefined,
    )
    .map(
      (record) =>
        [
          record.latitude!,
          record.longitude!,
        ] as [number, number],
    )
  const start = positions[0]
  const end = positions.at(-1)

  const selectedPositions =
    selectedRecords
      ?.filter(
        (record) =>
          record.latitude !== undefined &&
          record.longitude !== undefined,
      )
      .map(
        (record) =>
          [
            record.latitude!,
            record.longitude!,
          ] as [number, number],
      ) ?? []

  const firstTimestamp = records.find(
    (record) => record.timestamp !== undefined,
  )?.timestamp

  const hoveredRecord =
    hoveredElapsed !== null &&
      hoveredElapsed !== undefined &&
      firstTimestamp !== undefined
      ? records.reduce<ActivityRecord | undefined>(
        (closest, record) => {
          if (
            record.timestamp === undefined ||
            record.latitude === undefined ||
            record.longitude === undefined
          ) {
            return closest
          }

          if (closest?.timestamp === undefined) {
            return record
          }

          const recordElapsed =
            (record.timestamp.getTime() - firstTimestamp.getTime()) / 1000

          const closestElapsed =
            (closest.timestamp.getTime() - firstTimestamp.getTime()) / 1000

          return Math.abs(recordElapsed - hoveredElapsed) <
            Math.abs(closestElapsed - hoveredElapsed)
            ? record
            : closest
        },
        undefined,
      )
      : undefined

  if (positions.length === 0) {
    return null
  }

  return (
    <section className="activity-map">
      <div className="activity-map__header">
        <div>
          <h3>Route</h3>
          <p>GPS route recorded in the activity.</p>
        </div>
      </div>

      <div className="activity-map__canvas">
        <MapContainer
          bounds={positions}
          scrollWheelZoom={false}
          style={{
            width: '100%',
            height: '100%',
          }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <Polyline
            positions={positions}
            pathOptions={{
              weight: 4,
              opacity: 0.85,
            }}
          />

          {selectedPositions.length > 1 && (
            <Polyline
              positions={selectedPositions}
              pathOptions={{
                weight: 6,
                opacity: 1,
              }}
            />
          )}

          {hoveredRecord?.latitude !== undefined &&
            hoveredRecord.longitude !== undefined && (
              <CircleMarker
                center={[
                  hoveredRecord.latitude,
                  hoveredRecord.longitude,
                ]}
                radius={7}
                pathOptions={{
                  fillOpacity: 1,
                  weight: 3,
                }}
              >
                <Tooltip
                  permanent
                  direction="top"
                  offset={[0, -8]}
                  opacity={1}
                >
                  <div className="map-hover-tooltip">
                    <strong>
                      {hoveredElapsed !== null &&
                        hoveredElapsed !== undefined
                        ? formatElapsedTime(hoveredElapsed)
                        : '-'}
                    </strong>

                    <span>Power {formatPower(hoveredRecord.power)}</span>
                    <span>HR {formatHeartRate(hoveredRecord.heartRate)}</span>
                    <span>Speed {formatSpeed(hoveredRecord.speed)}</span>
                    <span>
                      Elevation {formatElevation(hoveredRecord.altitude)}
                    </span>
                  </div>
                </Tooltip>
              </CircleMarker>
            )}

          {start && (
            <CircleMarker
              center={start}
              radius={6}
              pathOptions={{
                fillOpacity: 1,
                weight: 2,
              }}
            />
          )}

          {end && (
            <CircleMarker
              center={end}
              radius={6}
              pathOptions={{
                fillOpacity: 1,
                weight: 2,
              }}
            />
          )}
        </MapContainer>
      </div>
    </section>
  )
}
