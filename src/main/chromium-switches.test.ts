import { describe, expect, it } from 'vitest'
import {
  applyChromiumSwitches,
  CHROMIUM_SWITCHES,
  LINUX_CHROMIUM_SWITCHES
} from './chromium-switches'

describe('chromium switches', () => {
  it('keeps a covered window taking scripted input', () => {
    expect(CHROMIUM_SWITCHES.map((s) => s.name)).toContain('disable-backgrounding-occluded-windows')
  })

  it('appends every switch, with its value only when it has one', () => {
    const calls: unknown[][] = []
    applyChromiumSwitches({ appendSwitch: (...args: unknown[]) => void calls.push(args) }, 'darwin')
    expect(calls).toEqual(
      CHROMIUM_SWITCHES.map((s) => (s.value === undefined ? [s.name] : [s.name, s.value]))
    )
  })

  it('keeps video frames out of GPU buffers on Linux only', () => {
    const names = (platform: string): string[] => {
      const out: string[] = []
      applyChromiumSwitches({ appendSwitch: (name: string) => void out.push(name) }, platform)
      return out
    }
    expect(LINUX_CHROMIUM_SWITCHES.map((s) => s.name)).toEqual([
      'disable-gpu-memory-buffer-video-frames'
    ])
    expect(names('linux')).toContain('disable-gpu-memory-buffer-video-frames')
    expect(names('linux')).toContain('disable-backgrounding-occluded-windows')
    expect(names('darwin')).not.toContain('disable-gpu-memory-buffer-video-frames')
  })
})
