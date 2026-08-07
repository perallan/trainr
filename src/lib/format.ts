export function formatDistance(meters?: number): string {
  if (meters === undefined) return '-'

  return `${(meters / 1000).toFixed(1)} km`
}

export function formatDuration(seconds?: number): string {
  if (seconds === undefined) return '-'

  const totalSeconds = Math.round(seconds)

  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const secs = totalSeconds % 60

  return [
    hours,
    minutes.toString().padStart(2, '0'),
    secs.toString().padStart(2, '0'),
  ].join(':')
}

export function formatPower(watts?: number): string {
  if (watts === undefined) return '-'

  return `${Math.round(watts)} W`
}

export function formatHeartRate(bpm?: number): string {
  if (bpm === undefined) return '-'

  return `${Math.round(bpm)} bpm`
}

export function formatElevation(meters?: number): string {
  if (meters === undefined) return '-'

  return `${Math.round(meters)} m`
}

export function formatCadence(rpm?: number): string {
  if (rpm === undefined) return '-'

  return `${Math.round(rpm)} rpm`
}

export function formatDateTime(date?: Date): string {
  if (date === undefined) return '-'

  return date.toLocaleString()
}

export function formatSpeed(metersPerSecond?: number): string {
  if (metersPerSecond === undefined) return '-'

  return `${(metersPerSecond * 3.6).toFixed(1)} km/h`
}
