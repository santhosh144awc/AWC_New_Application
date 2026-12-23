/**
 * Non-linear stepped milestone arrays for currency range sliders.
 * Gives fine-grained control over common everyday SIP amounts (₹500–₹50,000)
 * while still spanning up to ₹10,00,000 smoothly.
 */

export const SIP_AMOUNT_STEPS: readonly number[] = [
  500, 1000, 1500, 2000, 2500, 3000, 3500, 4000, 4500, 5000,
  6000, 7000, 8000, 9000, 10000,
  15000, 20000, 25000, 30000, 35000, 40000, 45000, 50000,
  60000, 70000, 80000, 90000, 100000,
  150000, 200000, 250000, 300000,
  400000, 500000, 600000, 700000, 800000, 900000, 1000000,
];

export const SIP_GROWTH_AMOUNT_STEPS: readonly number[] = [
  0,
  ...SIP_AMOUNT_STEPS,
];

export const LUMPSUM_AMOUNT_STEPS: readonly number[] = [
  5000, 10000, 15000, 20000, 25000, 30000, 50000,
  100000, 150000, 200000, 250000, 300000, 350000, 400000, 500000,
  1000000, 1500000, 2000000, 2500000, 5000000,
  10000000, 20000000, 30000000, 50000000, 75000000, 100000000,
];

export const SWP_CORPUS_STEPS: readonly number[] = [
  10000, 25000, 50000,
  100000, 200000, 300000, 500000,
  1000000, 1500000, 2000000, 2500000, 3000000, 5000000, 7500000,
  10000000, 15000000, 20000000, 30000000, 50000000, 75000000, 100000000,
];

export const SWP_WITHDRAWAL_STEPS: readonly number[] = [
  500, 1000, 2000, 3000, 5000,
  10000, 15000, 20000, 25000, 30000, 40000, 50000,
  60000, 75000, 100000,
  150000, 200000, 300000, 500000, 750000, 1000000,
];

/**
 * Maps an arbitrary numeric value to the nearest index in a sorted `steps` array.
 */
export function valueToStepIndex(value: number, steps: readonly number[]): number {
  if (!Number.isFinite(value) || value <= steps[0]) return 0;
  if (value >= steps[steps.length - 1]) return steps.length - 1;

  let closestIdx = 0;
  let minDiff = Math.abs(value - steps[0]);

  for (let i = 1; i < steps.length; i++) {
    const diff = Math.abs(value - steps[i]);
    if (diff < minDiff) {
      minDiff = diff;
      closestIdx = i;
    }
  }
  return closestIdx;
}

/**
 * Maps a slider index back to its milestone rupee value.
 */
export function stepIndexToValue(index: number, steps: readonly number[]): number {
  const clamped = Math.max(0, Math.min(steps.length - 1, Math.round(index)));
  return steps[clamped];
}
