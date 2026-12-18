import { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Coins,
  AlertTriangle,
  Plus,
  Minus,
  Wallet,
  ShieldCheck,
} from 'lucide-react';
import { USER_PROFILE } from '../data/mockData';
import { formatRupiah, formatDiscount } from '../utils/format';
import VoucherCard from './VoucherCard';
import AnimatedNumber from './AnimatedNumber';

export default function CheckoutView({
  restaurant,
  cartItems,
  evaluatedVouchers,
  selectedFoodVoucherId,
  selectedShippingVoucherId,
  useCoins,
  totals,
  bestCombination,
  isOptimalActive,
  pendingConflict,
  savingsPulseKey,
  onBack,
  onAddMoreMenu,
  onUpdateQty,
  onApplyBestCombination,
  onRequestSelectVoucher,
  onRequestToggleCoins,
  onResolveConflict,
  onCancelConflict,
  onPlaceOrder,
}) {
  const [ineligibleOpen, setIneligibleOpen] = useState(false);

  const eligibleVouchers = evaluatedVouchers
    .filter((v) => v.eligible)
    .sort((a, b) => b.realSavings - a.realSavings);

  const ineligibleVouchers = evaluatedVouchers
    .filter((v) => !v.eligible)
    .sort((a, b) => a.shortfall - b.shortfall);

  const extraSavingsAvailable = Math.max(
    0,
    (bestCombination?.totals?.totalSavings || 0) - totals.totalSavings
  );

  const totalItems = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="flex flex-1 flex-col pb-32">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200/70 bg-white px-4 py-3.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke menu restoran"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F8FA] text-slate-700 transition hover:bg-slate-200/70 active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-[15px] font-bold text-[#111827]">Checkout</h1>
          <p className="truncate text-xs text-[#6B7280]">{restaurant.name}</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#F7F8FA] px-2.5 py-1 text-xs font-semibold text-slate-600">
          <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
          Harga Jelas
        </span>
      </header>

      <main className="flex flex-col gap-4 px-4 pt-4">
        {/* Delivery Address Card */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF5F2] text-[#EE4D2D]">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#111827]">
                {USER_PROFILE.addressTitle}
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280]">
                {USER_PROFILE.addressDetail}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#111827]">
                Estimasi tiba {restaurant.etaMinutes} • {restaurant.distanceKm} km
              </p>
            </div>
          </div>
        </section>

        {/* Order Items Card (Editable Qty so user can test minSpend live!) */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-slate-900">
              Pesananmu ({totalItems})
            </h2>
            <button
              type="button"
              onClick={onAddMoreMenu}
              className="text-xs font-bold text-[#EE4D2D] hover:underline"
            >
              + Tambah Menu
            </button>
          </div>

          <div className="mt-3 flex flex-col divide-y divide-slate-100">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {formatRupiah(item.price)} × {item.qty} ={' '}
                    <span className="font-semibold text-slate-700">
                      {formatRupiah(item.price * item.qty)}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#F7F8FA] p-1">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label={`Kurangi ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-slate-700 shadow-2xs transition hover:text-[#EE4D2D] active:scale-90"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[18px] text-center text-xs font-bold text-slate-900">
                    {item.qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, 1)}
                    aria-label={`Tambah ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EE4D2D] text-white shadow-2xs transition active:scale-90"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SMART AUTO-APPLY BEST VOUCHER CARD */}
        <section
          className={`rounded-xl border p-4 shadow-xs transition ${
            isOptimalActive
              ? 'border-[#059669]/35 bg-[#ECFDF5]/60'
              : 'border-[#EE4D2D]/25 bg-white'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[15px] font-bold text-slate-900">
                  Smart Voucher Optimizer
                </h2>
                {isOptimalActive && (
                  <span
                    key={savingsPulseKey}
                    className="animate-savings-pulse inline-flex items-center gap-1 rounded-full bg-[#059669] px-2.5 py-0.5 text-xs font-bold text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Kombinasi Terbaik Aktif
                  </span>
                )}
              </div>

              {bestCombination?.totals?.totalSavings > 0 ? (
                isOptimalActive ? (
                  <p className="mt-1.5 text-sm font-bold text-[#059669]">
                    Kamu sudah hemat maksimal{' '}
                    <AnimatedNumber value={totals.totalSavings} />
                  </p>
                ) : (
                  <p className="mt-1.5 text-sm font-bold text-[#059669]">
                    Bisa hemat{' '}
                    {extraSavingsAvailable > 0
                      ? `${formatRupiah(extraSavingsAvailable)} lebih banyak`
                      : formatRupiah(bestCombination.totals.totalSavings)}
                  </p>
                )
              ) : (
                <p className="mt-1 text-xs text-slate-500">
                  Tambah belanjaan agar voucher promo bisa langsung dipakai.
                </p>
              )}

              <p className="mt-1 text-xs text-slate-500">
                Otomatis menghitung gabungan voucher makanan, gratis ongkir, dan
                Koin Shopee termurah tanpa konflik.
              </p>
            </div>
          </div>

          <button
            type="button"
            disabled={
              isOptimalActive || (bestCombination?.totals?.totalSavings || 0) <= 0
            }
            onClick={onApplyBestCombination}
            className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition active:scale-[0.98] ${
              isOptimalActive
                ? 'cursor-default bg-[#059669]/15 text-[#059669]'
                : (bestCombination?.totals?.totalSavings || 0) <= 0
                  ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                  : 'bg-[#EE4D2D] text-white shadow-sm shadow-[#EE4D2D]/25 hover:bg-[#D73E1F]'
            }`}
          >
            {isOptimalActive ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                Kombinasi Termurah Sudah Terpasang
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Gunakan Kombinasi Termurah
              </>
            )}
          </button>
        </section>

        {/* FRIENDLY INLINE CONFLICT WARNING (#D97706 — DESIGN-SYSTEM.md & INTERACTION-SPEC.md) */}
        {pendingConflict && (
          <section
            role="alert"
            className="animate-shake rounded-xl border border-[#D97706]/50 bg-[#FFFBEB] p-4 shadow-xs"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#92400E]">
                  Promo Tidak Bisa Digabung
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#92400E]">
                  {pendingConflict.message}
                </p>

                {/* Transparent Comparison Box */}
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-white/90 p-3 text-xs">
                  <div>
                    <p className="text-[#6B7280]">Pilihan Sekarang</p>
                    <p className="mt-0.5 text-sm font-bold text-[#059669]">
                      Hemat {formatRupiah(pendingConflict.currentSavings)}
                    </p>
                  </div>
                  <div className="border-l border-[#D97706]/25 pl-2.5">
                    <p className="text-[#6B7280]">Jika Diganti</p>
                    <p className="mt-0.5 text-sm font-bold text-[#111827]">
                      Hemat {formatRupiah(pendingConflict.newSavings)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onResolveConflict}
                    className="rounded-xl bg-[#EE4D2D] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#D73E1F] active:scale-95"
                  >
                    Tetap Ganti Pilihan
                  </button>
                  <button
                    type="button"
                    onClick={onCancelConflict}
                    className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#111827] ring-1 ring-slate-200 transition hover:bg-slate-50 active:scale-95"
                  >
                    Batal, Pertahankan
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ELIGIBLE VOUCHERS SECTION */}
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-slate-900">
              Voucher Bisa Dipakai ({eligibleVouchers.length})
            </h2>
            <span className="text-xs text-slate-500">
              Diurutkan potongan terbesar
            </span>
          </div>

          {eligibleVouchers.length === 0 ? (
            <div className="rounded-2xl border border-slate-200/80 bg-white p-4 text-center">
              <p className="text-sm font-bold text-slate-700">
                Belum ada voucher yang memenuhi syarat
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Buka daftar di bawah untuk melihat minimal belanja tiap voucher.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {eligibleVouchers.map((voucher) => {
                const isSelected =
                  voucher.id === selectedFoodVoucherId ||
                  voucher.id === selectedShippingVoucherId;
                const isConflictTarget =
                  pendingConflict?.targetVoucherId === voucher.id;

                return (
                  <VoucherCard
                    key={voucher.id}
                    voucher={voucher}
                    isSelected={isSelected}
                    isConflictTarget={isConflictTarget}
                    onSelect={onRequestSelectVoucher}
                  />
                );
              })}
            </div>
          )}
        </section>

        {/* KOIN SHOPEE CARD (Ringkas sejajar panel voucher — INTERACTION-SPEC.md §3) */}
        <section
          className={`rounded-xl border p-4 shadow-xs transition ${
            pendingConflict?.type === 'coins'
              ? 'border-[#D97706] bg-[#FFFBEB] ring-2 ring-[#D97706]/20'
              : useCoins && totals.coinDiscount > 0
                ? 'border-[#EE4D2D] bg-[#FFF5F2]'
                : 'border-slate-200/80 bg-white'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#D97706]">
                <Coins className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold leading-snug text-[#059669]">
                  {totals.isExclusiveActive
                    ? 'Terkunci voucher eksklusif'
                    : `Hemat ${formatRupiah(totals.maxUsableCoins)}`}
                </p>
                <h3 className="mt-0.5 text-sm font-semibold text-[#111827]">
                  Tukarkan Koin Shopee
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280]">
                  Saldo {USER_PROFILE.shopeeCoins.toLocaleString('id-ID')} Koin •
                  Bisa digabung promo stackable
                </p>
              </div>
            </div>

            {/* Accessible Switch */}
            <button
              type="button"
              role="switch"
              aria-checked={useCoins && totals.coinDiscount > 0}
              aria-label="Gunakan Koin Shopee"
              onClick={onRequestToggleCoins}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors ${
                useCoins && totals.coinDiscount > 0
                  ? 'bg-[#EE4D2D]'
                  : 'bg-slate-300'
              }`}
            >
              <span
                className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform ${
                  useCoins && totals.coinDiscount > 0
                    ? 'translate-x-5'
                    : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </section>

        {/* INELIGIBLE VOUCHERS COLLAPSIBLE ACCORDION (SKILL.md Rule 3) */}
        {ineligibleVouchers.length > 0 && (
          <section className="rounded-xl border border-slate-200/80 bg-white shadow-xs">
            <button
              type="button"
              onClick={() => setIneligibleOpen((prev) => !prev)}
              aria-expanded={ineligibleOpen}
              className="flex w-full items-center justify-between p-4 text-left"
            >
              <div>
                <h3 className="text-[15px] font-bold text-slate-800">
                  Belum Memenuhi Syarat ({ineligibleVouchers.length})
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {ineligibleOpen
                    ? 'Sembunyikan voucher yang belum bisa dipakai'
                    : 'Ketuk untuk lihat kekurangan minimal belanja'}
                </p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F8FA] text-slate-500">
                {ineligibleOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </button>

            {ineligibleOpen && (
              <div className="flex flex-col gap-3 border-t border-slate-100 bg-[#F7F8FA]/70 p-4">
                {ineligibleVouchers.map((voucher) => (
                  <VoucherCard
                    key={voucher.id}
                    voucher={voucher}
                    isSelected={false}
                    isConflictTarget={false}
                    onSelect={() => {}}
                    onAddMoreItems={onAddMoreMenu}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {/* PAYMENT METHOD CARD */}
        <section className="flex items-center justify-between rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF5F2] text-[#EE4D2D]">
              <Wallet className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#111827]">
                {USER_PROFILE.paymentMethod.name}
              </p>
              <p className="text-xs text-[#6B7280]">
                Saldo tersedia {formatRupiah(USER_PROFILE.paymentMethod.balance)}
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#F7F8FA] px-2.5 py-1 text-xs font-semibold text-[#6B7280]">
            Otomatis
          </span>
        </section>

        {/* TRANSPARENT BEFORE-AFTER PRICE SUMMARY (PRD A4 & SKILL Rule 4) */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
          <h2 className="text-[15px] font-bold text-slate-900">
            Rincian Pembayaran (Before–After)
          </h2>

          <div className="mt-3 flex flex-col gap-2 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal Makanan ({totalItems} item)</span>
              <span className="font-semibold text-slate-800">
                {formatRupiah(totals.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Ongkos Kirim</span>
              <span className="font-semibold text-slate-800">
                {formatRupiah(totals.deliveryFee)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Biaya Layanan</span>
              <span className="font-semibold text-slate-800">
                {formatRupiah(totals.serviceFee)}
              </span>
            </div>

            {/* Original Price Before Discount */}
            <div className="mt-1 flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5">
              <span className="font-semibold text-slate-700">
                Harga Awal (Sebelum Diskon)
              </span>
              <span
                className={
                  totals.totalSavings > 0
                    ? 'font-semibold text-slate-400 line-through'
                    : 'font-bold text-slate-900'
                }
              >
                {formatRupiah(totals.originalTotal)}
              </span>
            </div>

            {/* Net Discount Breakdown */}
            <div className="mt-1 flex flex-col gap-1.5 rounded-xl bg-[#F7F8FA] p-3">
              <p className="text-xs font-bold text-slate-700">
                Rincian Potongan Bersih
              </p>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">
                  Voucher Makanan
                  {totals.activeFoodVoucher
                    ? ` (${totals.activeFoodVoucher.title})`
                    : ''}
                </span>
                <span
                  className={
                    totals.foodDiscount > 0
                      ? 'font-bold text-[#059669]'
                      : 'text-slate-400'
                  }
                >
                  {formatDiscount(totals.foodDiscount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">
                  Gratis Ongkir
                  {totals.activeShippingVoucher
                    ? ` (${totals.activeShippingVoucher.title})`
                    : ''}
                </span>
                <span
                  className={
                    totals.shippingDiscount > 0
                      ? 'font-bold text-[#059669]'
                      : 'text-slate-400'
                  }
                >
                  {formatDiscount(totals.shippingDiscount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-600">Koin Shopee</span>
                <span
                  className={
                    totals.coinDiscount > 0
                      ? 'font-bold text-[#059669]'
                      : 'text-slate-400'
                  }
                >
                  {formatDiscount(totals.coinDiscount)}
                </span>
              </div>
            </div>

            {/* Total Hemat Highlighted */}
            {totals.totalSavings > 0 && (
              <div
                key={`summary-${savingsPulseKey}`}
                className="animate-savings-pulse mt-1 flex items-center justify-between rounded-xl bg-[#ECFDF5] px-3 py-2.5"
              >
                <span className="text-xs font-bold text-[#059669]">
                  Total Hemat Kamu
                </span>
                <AnimatedNumber
                  value={totals.totalSavings}
                  prefix="Hemat "
                  className="text-sm font-extrabold text-[#059669]"
                />
              </div>
            )}

            {/* Final Payable Total */}
            <div className="mt-1 flex items-baseline justify-between border-t border-slate-200 pt-3">
              <span className="text-sm font-bold text-slate-900">
                Total Bayar Final
              </span>
              <div className="flex items-baseline gap-2">
                {totals.totalSavings > 0 && (
                  <span className="text-xs text-slate-400 line-through">
                    {formatRupiah(totals.originalTotal)}
                  </span>
                )}
                <AnimatedNumber
                  value={totals.finalTotal}
                  className="text-lg font-extrabold text-slate-900"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* STICKY BOTTOM CHECKOUT BAR (Thumb Zone min-h-[48px] — DESIGN-SYSTEM.md & AC-05) */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[420px] -translate-x-1/2 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            {/* Before price crossed out + Badge Total Hemat RpXX.XXX */}
            <div className="flex flex-wrap items-center gap-1.5">
              {totals.totalSavings > 0 && (
                <>
                  <span className="text-xs font-medium text-[#6B7280] line-through">
                    {formatRupiah(totals.originalTotal)}
                  </span>
                  <span
                    key={`pill-${savingsPulseKey}`}
                    className="animate-savings-pulse inline-flex items-center rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#059669]"
                  >
                    <AnimatedNumber
                      value={totals.totalSavings}
                      prefix="Total Hemat "
                    />
                  </span>
                </>
              )}
              {totals.totalSavings === 0 && (
                <span className="text-xs text-[#6B7280]">Total Pembayaran</span>
              )}
            </div>

            {/* Large bold final price */}
            <AnimatedNumber
              value={totals.finalTotal}
              className="mt-0.5 block text-lg font-extrabold tracking-tight text-[#111827]"
            />
          </div>

          <button
            type="button"
            onClick={onPlaceOrder}
            className="min-h-[48px] shrink-0 rounded-xl bg-[#EE4D2D] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#EE4D2D]/25 transition hover:bg-[#D73E1F] active:scale-[0.97]"
          >
            Buat Pesanan
          </button>
        </div>
      </div>
    </div>
  );
}
