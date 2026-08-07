import { describe, expect, it } from 'vitest';
import {
  formatCadence,
  formatDateTime,
  formatDistance,
  formatDuration,
  formatElevation,
  formatHeartRate,
  formatPower,
  formatSpeed,
} from './format';

describe('formatDistance', () => {
  it('formats meters as kilometers', () => {
    expect(formatDistance(209424.14)).toBe('209.4 km')
  })

  it('returns dash when value is missing', () => {
    expect(formatDistance()).toBe('-')
  })
})

describe('formatDuration', () => {
  it('formats seconds as h:mm:ss', () => {
    expect(formatDuration(21499.613)).toBe('5:58:20')
  })

  it('pads minutes and seconds', () => {
    expect(formatDuration(3661)).toBe('1:01:01')
  })

  it('handles durations shorter than one hour', () => {
    expect(formatDuration(125)).toBe('0:02:05')
  })

  it('rounds fractional seconds', () => {
    expect(formatDuration(59.6)).toBe('0:01:00')
  })

  it('handles zero', () => {
    expect(formatDuration(0)).toBe('0:00:00')
  })

  it('returns dash when value is missing', () => {
    expect(formatDuration()).toBe('-')
  })
})

describe('formatPower', () => {
  it('formats watts', () => {
    expect(formatPower(226)).toBe('226 W')
  })
})

describe('formatHeartRate', () => {
  it('formats heart rate', () => {
    expect(formatHeartRate(131)).toBe('131 bpm')
  })
})

describe('formatCadence', () => {
  it('formats cadence', () => {
    expect(formatCadence(82)).toBe('82 rpm')
  })
})

describe('formatElevation', () => {
  it('formats elevation', () => {
    expect(formatElevation(1928)).toBe('1928 m')
  })
})

describe('formatDateTime', () => {
  it('returns dash when date is missing', () => {
    expect(formatDateTime()).toBe('-')
  })
})

describe('formatSpeed', () => {
  it('formats meters per second as kilometers per hour', () => {
    expect(formatSpeed(9.741)).toBe('35.1 km/h')
  })

  it('returns dash when value is missing', () => {
    expect(formatSpeed()).toBe('-')
  })
})
