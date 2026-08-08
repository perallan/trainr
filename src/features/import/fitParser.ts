import { Decoder, Stream } from '@garmin/fitsdk';

export type ParsedActivity = {
  sport: string | undefined
  subSport: string | undefined
  startTime: Date | undefined

  totalDistance: number | undefined
  totalTimerTime: number | undefined
  totalElapsedTime: number | undefined

  avgHeartRate: number | undefined
  maxHeartRate: number | undefined

  avgPower: number | undefined
  maxPower: number | undefined
  normalizedPower: number | undefined

  avgSpeed: number | undefined
  maxSpeed: number | undefined

  avgCadence: number | undefined
  maxCadence: number | undefined

  totalAscent: number | undefined
  totalDescent: number | undefined

  records: ActivityRecord[]
}

export type ActivityRecord = {
  timestamp: Date | undefined
  heartRate: number | undefined
  cadence: number | undefined
  power: number | undefined
  speed: number | undefined
  altitude: number | undefined
  distance: number | undefined
  latitude: number | undefined
  longitude: number | undefined
}

function semicirclesToDegrees(value: number): number {
  return value * (180 / 2 ** 31)
}

export async function parseFit(
  buffer: ArrayBuffer,
): Promise<ParsedActivity> {
  const bytes = new Uint8Array(buffer)
  const stream = Stream.fromByteArray(bytes)

  const decoder = new Decoder(stream)

  if (!decoder.isFIT()) {
    throw new Error('Not a valid FIT file')
  }

  if (!decoder.checkIntegrity()) {
    throw new Error('FIT file failed integrity check')
  }

  const { messages, errors } = decoder.read({
    convertTypesToStrings: true,
  })

  console.log('FIT errors:', errors)

  const session = messages.sessionMesgs?.[0]

  if (!session) {
    throw new Error('FIT file contains no session')
  }

  const records: ActivityRecord[] =
    messages.recordMesgs?.map((record) => ({
      timestamp:
        record.timestamp !== undefined
          ? new Date(record.timestamp)
          : undefined,

      heartRate: record.heartRate,
      cadence: record.cadence,
      power: record.power,
      speed:
        record.enhancedSpeed ??
        record.speed,
      altitude:
        record.enhancedAltitude ??
        record.altitude,
      distance: record.distance,
      latitude:
        record.positionLat !== undefined
          ? semicirclesToDegrees(record.positionLat)
          : undefined,

      longitude:
        record.positionLong !== undefined
          ? semicirclesToDegrees(record.positionLong)
          : undefined,
    })) ?? []

  console.log('First records:', records.slice(0, 5))
  console.log('Record count:', records.length)
  console.log('First raw record:', messages.recordMesgs?.[0])

  return {
    sport:
      session.sport !== undefined
        ? String(session.sport)
        : undefined,

    subSport:
      session.subSport !== undefined
        ? String(session.subSport)
        : undefined,

    startTime:
      session.startTime !== undefined
        ? new Date(session.startTime)
        : undefined,

    totalDistance: session.totalDistance,
    totalTimerTime: session.totalTimerTime,
    totalElapsedTime: session.totalElapsedTime,

    avgHeartRate: session.avgHeartRate,
    maxHeartRate: session.maxHeartRate,

    avgPower: session.avgPower,
    maxPower: session.maxPower,
    normalizedPower: session.normalizedPower,

    avgSpeed:
      session.enhancedAvgSpeed ??
      session.avgSpeed,

    maxSpeed:
      session.enhancedMaxSpeed ??
      session.maxSpeed,

    avgCadence: session.avgCadence,
    maxCadence: session.maxCadence,

    totalAscent: session.totalAscent,
    totalDescent: session.totalDescent,

    records,
  }
}
