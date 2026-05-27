type Listener = () => void

class Simulator {
  private intervalId: ReturnType<typeof setInterval> | null = null
  private listeners: Set<Listener> = new Set()
  private _isRunning = false
  private _speed = 2000

  get isRunning() { return this._isRunning }

  subscribe(listener: Listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  start(speed = this._speed) {
    if (this._isRunning) return
    this._speed = speed
    this._isRunning = true
    this.intervalId = setInterval(() => {
      this.listeners.forEach(fn => fn())
    }, this._speed)
  }

  pause() {
    if (this.intervalId) clearInterval(this.intervalId)
    this._isRunning = false
  }

  setSpeed(ms: number) {
    this._speed = ms
    if (this._isRunning) {
      this.pause()
      this.start(ms)
    }
  }
}

export const simulator = new Simulator()
