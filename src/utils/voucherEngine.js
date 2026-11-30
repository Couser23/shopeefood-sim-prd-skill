import { VOUCHERS } from '../data/mockData.js';

/**
 * Calculate real Rupiah savings for a single voucher given current subtotal & deliveryFee.
 * Also returns eligibility status and exact shortfall if ineligible.
 */
export function evaluateVoucher(voucher, subtotal, deliveryFee) {
  const shortfall = Math.max(0, voucher.minSpend - subtotal);
  const eligible = subtotal >= voucher.minSpend && subtotal > 0;

  let rawDiscount = 0;
  if (voucher.category === 'food') {
    rawDiscount = Math.floor((subtotal * voucher.discountPercent) / 100);
  } else if (voucher.category === 'shipping') {
    rawDiscount = Math.floor((deliveryFee * voucher.discountPercent) / 100);
  }

  const realSavings = Math.min(rawDiscount, voucher.maxDiscount);
  // Potential savings at minSpend (helpful to preview for ineligible vouchers)
  const potentialBase = voucher.category === 'food' ? voucher.minSpend : deliveryFee;
  const potentialSavings = Math.min(
    Math.floor((potentialBase * voucher.discountPercent) / 100),
    voucher.maxDiscount
  );

  return {
    ...voucher,
    eligible,
    shortfall,
    realSavings: eligible ? realSavings : 0,
    potentialSavings,
  };
}

/**
 * Compute maximum usable Shopee Coins (max 25% of subtotal, capped by user balance & remaining bill).
 */
export function calculateUsableCoins({
  subtotal,
  deliveryFee,
  serviceFee,
  foodDiscount,
  shippingDiscount,
  availableCoins,
  canStackCoins,
}) {
  if (!canStackCoins || subtotal <= 0 || availableCoins <= 0) return 0;
  const maxByPolicy = Math.floor(subtotal * 0.25);
  const remainingBill = Math.max(
    0,
    subtotal + deliveryFee + serviceFee - foodDiscount - shippingDiscount
  );
  return Math.min(availableCoins, maxByPolicy, remainingBill);
}

/**
 * Calculate complete price breakdown for a given selection state.
 */
export function calculateCheckoutTotals({
  subtotal,
  deliveryFee,
  serviceFee,
  selectedFoodVoucherId,
  selectedShippingVoucherId,
  useCoins,
  availableCoins,
}) {
  const originalTotal = subtotal + deliveryFee + serviceFee;

  const foodVoucher = selectedFoodVoucherId
    ? VOUCHERS.find((v) => v.id === selectedFoodVoucherId)
    : null;
  const shippingVoucher = selectedShippingVoucherId
    ? VOUCHERS.find((v) => v.id === selectedShippingVoucherId)
    : null;

  const foodEval = foodVoucher
    ? evaluateVoucher(foodVoucher, subtotal, deliveryFee)
    : null;
  const shippingEval = shippingVoucher
    ? evaluateVoucher(shippingVoucher, subtotal, deliveryFee)
    : null;

  const foodDiscount = foodEval?.eligible ? foodEval.realSavings : 0;
  const shippingDiscount = shippingEval?.eligible ? shippingEval.realSavings : 0;

  const isExclusiveActive =
    (foodEval?.eligible && !foodEval.stackable) ||
    (shippingEval?.eligible && !shippingEval.stackable);

  const maxUsableCoins = calculateUsableCoins({
    subtotal,
    deliveryFee,
    serviceFee,
    foodDiscount,
    shippingDiscount,
    availableCoins,
    canStackCoins: !isExclusiveActive,
  });

  const coinDiscount = useCoins && !isExclusiveActive ? maxUsableCoins : 0;
  const totalSavings = foodDiscount + shippingDiscount + coinDiscount;
  const finalTotal = Math.max(0, originalTotal - totalSavings);

  return {
    subtotal,
    deliveryFee,
    serviceFee,
    originalTotal,
    foodDiscount,
    shippingDiscount,
    coinDiscount,
    maxUsableCoins,
    totalSavings,
    finalTotal,
    isExclusiveActive,
    activeFoodVoucher: foodEval?.eligible ? foodEval : null,
    activeShippingVoucher: shippingEval?.eligible ? shippingEval : null,
  };
}

/**
 * Exhaustively evaluate all valid (foodVoucher, shippingVoucher, useCoins) combinations
 * respecting eligibility and stackability rules to find the guaranteed lowest finalTotal.
 */
export function findBestVoucherCombination({
  subtotal,
  deliveryFee,
  serviceFee,
  availableCoins,
}) {
  const evaluated = VOUCHERS.map((v) => evaluateVoucher(v, subtotal, deliveryFee));
  const eligibleFood = [null, ...evaluated.filter((v) => v.category === 'food' && v.eligible)];
  const eligibleShipping = [
    null,
    ...evaluated.filter((v) => v.category === 'shipping' && v.eligible),
  ];

  let best = {
    selectedFoodVoucherId: null,
    selectedShippingVoucherId: null,
    useCoins: false,
    totals: calculateCheckoutTotals({
      subtotal,
      deliveryFee,
      serviceFee,
      selectedFoodVoucherId: null,
      selectedShippingVoucherId: null,
      useCoins: false,
      availableCoins,
    }),
  };

  for (const food of eligibleFood) {
    for (const shipping of eligibleShipping) {
      // Non-stackable voucher cannot be paired with another voucher
      if (food && !food.stackable && shipping) continue;
      if (shipping && !shipping.stackable && food) continue;

      const allowCoins = (!food || food.stackable) && (!shipping || shipping.stackable);
      const coinOptions = allowCoins ? [false, true] : [false];

      for (const useCoins of coinOptions) {
        const totals = calculateCheckoutTotals({
          subtotal,
          deliveryFee,
          serviceFee,
          selectedFoodVoucherId: food?.id ?? null,
          selectedShippingVoucherId: shipping?.id ?? null,
          useCoins,
          availableCoins,
        });

        // Pick strictly higher totalSavings; tie-break by fewer vouchers/coins needed
        const currentCount = (food ? 1 : 0) + (shipping ? 1 : 0) + (useCoins ? 1 : 0);
        const bestCount =
          (best.selectedFoodVoucherId ? 1 : 0) +
          (best.selectedShippingVoucherId ? 1 : 0) +
          (best.useCoins ? 1 : 0);

        if (
          totals.totalSavings > best.totals.totalSavings ||
          (totals.totalSavings === best.totals.totalSavings && currentCount < bestCount)
        ) {
          best = {
            selectedFoodVoucherId: food?.id ?? null,
            selectedShippingVoucherId: shipping?.id ?? null,
            useCoins,
            totals,
          };
        }
      }
    }
  }

  return best;
}

/**
 * Helper to check if current selection achieves the guaranteed lowest final price.
 */
export function isBestCombinationActive(currentTotals, bestCombination) {
  if (!bestCombination || bestCombination.totals.totalSavings <= 0) return false;
  return (
    currentTotals.totalSavings > 0 &&
    currentTotals.totalSavings >= bestCombination.totals.totalSavings
  );
}
