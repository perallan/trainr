export function formatElapsedTime(seconds: number): string {
  const totalSeconds = Math.round(seconds)

  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)

  return `${hours}:${minutes.toString().padStart(2, '0')}`
}

export function createHourTicks(maxElapsed: number): number[] {
  return Array.from(
    { length: Math.floor(maxElapsed / 3600) + 1 },
    (_, index) => index * 3600,
  )
}

export function getElapsedSeconds(
  timestamp: Date,
  startTimestamp: Date,
): number {
  return (
    timestamp.getTime() - startTimestamp.getTime()
  ) / 1000
}
