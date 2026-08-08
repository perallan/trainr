import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { parseFit } from './fitParser';



describe('parseFit', () => {
  it('parses a real FIT activity', async () => {
    const file = await readFile('test/fixtures/fit/short.fit')

    const buffer = file.buffer.slice(
      file.byteOffset,
      file.byteOffset + file.byteLength,
    ) as ArrayBuffer

    const activity = await parseFit(buffer)

    expect(activity.sport).toBe('cycling')
    expect(activity.totalDistance).toBeGreaterThan(0)
    expect(activity.totalTimerTime).toBeGreaterThan(0)

    expect(activity.records.length).toBeGreaterThan(0)
    expect(activity.records[0]?.timestamp).toBeInstanceOf(Date)

    expect(activity.avgSpeed).toBeGreaterThan(0)
    expect(activity.maxSpeed).toBeGreaterThan(0)

    expect(
      activity.records.some(
        (record) => record.speed !== undefined,
      ),
    ).toBe(true)
  })
})

it('parses GPS coordinates', async () => {
  const file = await readFile(
    'test/fixtures/fit/long.fit',
  )

  const buffer = file.buffer.slice(
    file.byteOffset,
    file.byteOffset + file.byteLength,
  ) as ArrayBuffer

  const activity = await parseFit(buffer)

  const gpsRecord = activity.records.find(
    (record) =>
      record.latitude !== undefined &&
      record.longitude !== undefined,
  )

  expect(gpsRecord).toBeDefined()

  expect(gpsRecord?.latitude).toBeGreaterThan(-90)
  expect(gpsRecord?.latitude).toBeLessThan(90)

  expect(gpsRecord?.longitude).toBeGreaterThan(-180)
  expect(gpsRecord?.longitude).toBeLessThan(180)
})
