import {
  CheckCircle2,
  Clock,
  MapPin,
  RotateCcw,
  Receipt,
  CreditCard,
} from 'lucide-react';
import { USER_PROFILE } from '../data/mockData';
import { formatRupiah, formatDiscount } from '../utils/format';

export default function OrderConfirmationModal({
  orderSummary,
  onResetSimulation,
}) {
  if (!orderSummary) return null;

  const { orderId, restaurant, items, totals, paymentMethod } = orderSummary;
  const chosenPaymentName =
    paymentMethod?.name || USER_PROFILE.paymentMethod.name;
  const chosenPaymentSubtitle = paymentMethod?.subtitle || '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-success-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/65 p-4 backdrop-blur-xs sm:items-center"
    >
      <div className="animate-modal max-h-[90vh] w-full max-w-[392px] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl dark:border dark:border-slate-800 dark:bg-slate-900">
        {/* Success Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669] dark:bg-emerald-950/70 dark:text-emerald-400">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2
            id="order-success-title"
            className="mt-3 text-lg font-extrabold text-[#111827] dark:text-slate-100"
          >
            Pesanan Berhasil Dibuat!
          </h2>
          <p className="mt-1 text-xs text-[#6B7280] dark:text-slate-400">
            Restoran sedang menyiapkan makananmu • ID #{orderId}
          </p>

          {totals.totalSavings > 0 && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-bold text-[#059669] dark:bg-emerald-950/70 dark:text-emerald-400">
              🎉 Kamu berhasil hemat {formatRupiah(totals.totalSavings)}
            </div>
          )}
        </div>

        {/* Delivery & Payment Info */}
        <div className="mt-4 flex flex-col gap-2 rounded-xl bg-[#F7F8FA] p-4 text-xs dark:bg-slate-800/70">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4D2D]" />
            <div>
              <p className="font-bold text-[#111827] dark:text-slate-100">
                {USER_PROFILE.addressTitle}
              </p>
              <p className="text-[#6B7280] dark:text-slate-400">
                {USER_PROFILE.addressDetail}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 border-t border-slate-200/70 pt-2 dark:border-slate-700">
            <Clock className="h-4 w-4 shrink-0 text-[#6B7280] dark:text-slate-400" />
            <span className="text-[#6B7280] dark:text-slate-300">
              Estimasi tiba dalam{' '}
              <strong className="text-[#111827] dark:text-slate-100">
                {restaurant.etaMinutes}
              </strong>
            </span>
          </div>
          <div className="flex items-start gap-2.5 border-t border-slate-200/70 pt-2 dark:border-slate-700">
            <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4D2D]" />
            <div>
              <p className="font-bold text-[#111827] dark:text-slate-100">
                Metode Pembayaran: {chosenPaymentName}
              </p>
              {chosenPaymentSubtitle && (
                <p className="text-[#6B7280] dark:text-slate-400">
                  {chosenPaymentSubtitle}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Transaction Breakdown */}
        <div className="mt-4 rounded-xl border border-slate-100 p-4 text-xs dark:border-slate-800">
          <div className="flex items-center gap-1.5 font-bold text-[#111827] dark:text-slate-100">
            <Receipt className="h-4 w-4 text-[#EE4D2D]" />
            <span>Ringkasan Transaksi — {restaurant.name}</span>
          </div>

          <ul className="mt-2.5 flex flex-col gap-1.5 text-[#6B7280] dark:text-slate-300">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-2">
                <span className="truncate">
                  {item.qty}× {item.name}
                </span>
                <span className="shrink-0 font-semibold text-[#111827] dark:text-slate-100">
                  {formatRupiah(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-col gap-1.5 border-t border-dashed border-slate-200 pt-3 dark:border-slate-700">
            <div className="flex justify-between text-[#6B7280] dark:text-slate-400">
              <span>Harga Awal (inc. Ongkir & Layanan)</span>
              <span
                className={
                  totals.totalSavings > 0 ? 'line-through' : 'font-semibold'
                }
              >
                {formatRupiah(totals.originalTotal)}
              </span>
            </div>

            {totals.foodDiscount > 0 && (
              <div className="flex justify-between text-[#059669] dark:text-emerald-400">
                <span>Voucher Makanan</span>
                <span className="font-bold">
                  {formatDiscount(totals.foodDiscount)}
                </span>
              </div>
            )}
            {totals.shippingDiscount > 0 && (
              <div className="flex justify-between text-[#059669] dark:text-emerald-400">
                <span>Gratis Ongkir</span>
                <span className="font-bold">
                  {formatDiscount(totals.shippingDiscount)}
                </span>
              </div>
            )}
            {totals.coinDiscount > 0 && (
              <div className="flex justify-between text-[#059669] dark:text-emerald-400">
                <span>Koin Shopee</span>
                <span className="font-bold">
                  {formatDiscount(totals.coinDiscount)}
                </span>
              </div>
            )}

            <div className="mt-1.5 flex items-baseline justify-between border-t border-slate-200 pt-2.5 dark:border-slate-800">
              <span className="text-sm font-bold text-[#111827] dark:text-slate-100">
                Total Dibayar ({chosenPaymentName})
              </span>
              <span className="text-base font-extrabold text-[#111827] dark:text-slate-100">
                {formatRupiah(totals.finalTotal)}
              </span>
            </div>
          </div>
        </div>

        {/* Reset Simulation Button (AC-05 & INTERACTION-SPEC.md §4) */}
        <button
          type="button"
          onClick={onResetSimulation}
          className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#EE4D2D] px-4 py-3 text-sm font-bold text-white shadow-md shadow-[#EE4D2D]/25 transition hover:bg-[#D73E1F] active:scale-[0.98]"
        >
          <RotateCcw className="h-4 w-4" />
          Reset / Pesan Lagi
        </button>
      </div>
    </div>
  );
}
