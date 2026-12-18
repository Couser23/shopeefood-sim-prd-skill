import { CheckCircle2, Clock, MapPin, RotateCcw, Receipt } from 'lucide-react';
import { USER_PROFILE } from '../data/mockData';
import { formatRupiah, formatDiscount } from '../utils/format';

export default function OrderConfirmationModal({
  orderSummary,
  onResetSimulation,
}) {
  if (!orderSummary) return null;

  const { orderId, restaurant, items, totals } = orderSummary;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-success-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/60 p-4 backdrop-blur-xs sm:items-center"
    >
      <div className="animate-modal max-h-[90vh] w-full max-w-[392px] overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl">
        {/* Success Header */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h2
            id="order-success-title"
            className="mt-3 text-lg font-extrabold text-slate-900"
          >
            Pesanan Berhasil Dibuat!
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Restoran sedang menyiapkan makananmu • ID #{orderId}
          </p>

          {totals.totalSavings > 0 && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-1.5 text-xs font-bold text-[#059669]">
              🎉 Kamu berhasil hemat {formatRupiah(totals.totalSavings)}
            </div>
          )}
        </div>

        {/* Delivery Info */}
        <div className="mt-4 flex flex-col gap-2 rounded-2xl bg-[#F7F8FA] p-4 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#EE4D2D]" />
            <div>
              <p className="font-bold text-slate-900">
                {USER_PROFILE.addressTitle}
              </p>
              <p className="text-slate-500">{USER_PROFILE.addressDetail}</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5 border-t border-slate-200/70 pt-2">
            <Clock className="h-4 w-4 shrink-0 text-slate-500" />
            <span className="text-slate-600">
              Estimasi tiba dalam{' '}
              <strong className="text-slate-900">{restaurant.etaMinutes}</strong>
            </span>
          </div>
        </div>

        {/* Transaction Breakdown */}
        <div className="mt-4 rounded-2xl border border-slate-100 p-4 text-xs">
          <div className="flex items-center gap-1.5 font-bold text-slate-900">
            <Receipt className="h-4 w-4 text-[#EE4D2D]" />
            <span>Ringkasan Transaksi — {restaurant.name}</span>
          </div>

          <ul className="mt-2.5 flex flex-col gap-1.5 text-slate-600">
            {items.map((item) => (
              <li key={item.id} className="flex justify-between gap-2">
                <span className="truncate">
                  {item.qty}× {item.name}
                </span>
                <span className="shrink-0 font-semibold text-slate-800">
                  {formatRupiah(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-col gap-1.5 border-t border-dashed border-slate-200 pt-3">
            <div className="flex justify-between text-slate-500">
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
              <div className="flex justify-between text-[#059669]">
                <span>Voucher Makanan</span>
                <span className="font-bold">
                  {formatDiscount(totals.foodDiscount)}
                </span>
              </div>
            )}
            {totals.shippingDiscount > 0 && (
              <div className="flex justify-between text-[#059669]">
                <span>Gratis Ongkir</span>
                <span className="font-bold">
                  {formatDiscount(totals.shippingDiscount)}
                </span>
              </div>
            )}
            {totals.coinDiscount > 0 && (
              <div className="flex justify-between text-[#059669]">
                <span>Koin Shopee</span>
                <span className="font-bold">
                  {formatDiscount(totals.coinDiscount)}
                </span>
              </div>
            )}

            <div className="mt-1.5 flex items-baseline justify-between border-t border-slate-200 pt-2.5">
              <span className="text-sm font-bold text-slate-900">
                Total Dibayar ({USER_PROFILE.paymentMethod.name})
              </span>
              <span className="text-base font-extrabold text-slate-900">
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
