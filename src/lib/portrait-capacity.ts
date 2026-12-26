/**
 * Steady-flow planning allowance; no queue-time forecast or measured provider benchmark.
 * Inputs are validated by the calculator before calling this function.
 */
export function portraitCapacity(portraits: number, minutes: number, secondsPerRender: number, currentSlots: number, utilisationPercent: number) {
  const availableSeconds = minutes * 60 * utilisationPercent / 100
  const requiredSlots = Math.ceil(portraits * secondsPerRender / availableSeconds)
  const capacity = Math.floor(currentSlots * availableSeconds / secondsPerRender)
  return { requiredSlots, capacity, shortfall: Math.max(0, portraits - capacity), additionalSlots: Math.max(0, requiredSlots - currentSlots) }
}
