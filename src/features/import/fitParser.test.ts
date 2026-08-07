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
