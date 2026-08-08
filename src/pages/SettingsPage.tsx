import { calculateHeartRateZones } from '../lib/heartRateZones';
import { calculatePowerZones } from '../lib/powerZones';
import { useSettingsStore } from '../stores/settingsStore';

export function SettingsPage() {
  const ftp = useSettingsStore((state) => state.ftp)
  const setFtp = useSettingsStore((state) => state.setFtp)
  const powerZones = calculatePowerZones(ftp)

  const maxHeartRate = useSettingsStore(
    (state) => state.maxHeartRate,
  )

  const setMaxHeartRate = useSettingsStore(
    (state) => state.setMaxHeartRate,
  )

  const heartRateZones = calculateHeartRateZones(maxHeartRate)

  return (
    <main>
      <section className="settings-page">
        <div className="page-heading">
          <span className="eyebrow">Preferences</span>
          <h1>Settings</h1>
          <p>
            Configure values used when Trainr analyses your activities.
          </p>
        </div>

        <div className="settings-card">
          <div>
            <h2>Cycling</h2>
            <p>
              FTP is used to calculate intensity factor and training
              stress.
            </p>
          </div>

          <div className="settings-fields">
            <label className="setting-field" htmlFor="ftp">
              <span>FTP</span>

              <div className="setting-input">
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
            </label>

            <label
              className="setting-field"
              htmlFor="max-heart-rate"
            >
              <span>Max heart rate</span>

              <div className="setting-input">
                <input
                  id="max-heart-rate"
                  type="number"
                  min="1"
                  value={maxHeartRate}
                  onChange={(event) => {
                    const value = Number(event.target.value)

                    if (Number.isFinite(value) && value > 0) {
                      setMaxHeartRate(value)
                    }
                  }}
                />

                <span>bpm</span>
              </div>
            </label>
          </div>
        </div>

        <div className="settings-card">
          <div className="power-zones">
            <div className="power-zones__header">
              <div>
                <h2>Power zones</h2>
                <p>Calculated from your current FTP.</p>
              </div>
            </div>

            <div className="power-zones__list">
              {powerZones.map((zone) => (
                <div
                  className="power-zone-row"
                  key={zone.zone}
                >
                  <div className="power-zone-row__label">
                    <strong>Z{zone.zone}</strong>
                    <span>{zone.name}</span>
                  </div>

                  <div className="power-zone-row__range">
                    {zone.max !== undefined
                      ? `${zone.min}–${zone.max} W`
                      : `${zone.min}+ W`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="settings-card">
          <div className="heart-rate-zones">
            <div className="heart-rate-zones__header">
              <div>
                <h2>Heart rate zones</h2>
                <p>Calculated from your current maximum heart rate.</p>
              </div>
            </div>

            <div className="heart-rate-zones__list">
              {heartRateZones.map((zone) => (
                <div
                  className="heart-rate-zone-row"
                  key={zone.zone}
                >
                  <div className="heart-rate-zone-row__label">
                    <strong>Z{zone.zone}</strong>
                    <span>{zone.name}</span>
                  </div>

                  <div className="heart-rate-zone-row__range">
                    {zone.min}–{zone.max} bpm
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
