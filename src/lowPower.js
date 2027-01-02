// Shared switch for the decorative effects (PourScroll and NavGlass).
// On once the device looks slow, or once scrolling has actually been slow.
const listeners = new Set()

let lowPower =
  navigator.hardwareConcurrency <= 2 || navigator.deviceMemory <= 2 || navigator.connection?.saveData === true

export const isLowPower = () => lowPower

export const setLowPower = () => {
  if (lowPower) return
  lowPower = true
  listeners.forEach((listener) => listener())
}

export const onLowPower = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}
