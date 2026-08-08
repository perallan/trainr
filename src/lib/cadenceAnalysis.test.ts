import { ActivityRecord } from "../features/import/fitParser";
import { calculateCadenceDistribution } from "./cadenceAnalysis";

it('calculates cadence distribution', () => {
  const start = new Date('2026-01-01T10:00:00Z')

  const records: ActivityRecord[] = [
    {
      timestamp: start,
      cadence: 0,
      power: undefined,
      heartRate: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    },
    {
      timestamp: new Date(start.getTime() + 10_000),
      cadence: 75,
      power: undefined,
      heartRate: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    },
    {
      timestamp: new Date(start.getTime() + 30_000),
      cadence: 85,
      power: undefined,
      heartRate: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    },
    {
      timestamp: new Date(start.getTime() + 60_000),
      cadence: 85,
      power: undefined,
      heartRate: undefined,
      speed: undefined,
      altitude: undefined,
      distance: undefined,
      latitude: undefined,
      longitude: undefined,
    },
  ]

  const result = calculateCadenceDistribution(records)

  expect(result[0]?.seconds).toBe(10)
  expect(result[2]?.seconds).toBe(20)
  expect(result[3]?.seconds).toBe(30)
})
