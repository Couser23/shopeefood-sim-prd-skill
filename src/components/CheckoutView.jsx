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
  Banknote,
  Landmark,
  ShieldCheck,
  Moon,
  Sun,
  Check,
  ArrowRightLeft,
} from 'lucide-react';
import { PAYMENT_METHODS, USER_PROFILE } from '../data/mockData';
import { formatRupiah, formatDiscount } from '../utils/format';
import VoucherCard from './VoucherCard';
import AnimatedNumber from './AnimatedNumber';
import FoodThumbnail from './FoodThumbnail';

const PAYMENT_ICONS = {
  shopeepay: Wallet,
  cod: Banknote,
  bank: Landmark,
};

export default function CheckoutView({
  restaurant,
  cartItems,
  evaluatedVouchers,
  selectedFoodVoucherId,
  selectedShippingVoucherId,
  useCoins,
  selectedPaymentMethodId,
  totals,
  bestCombination,
  isOptimalActive,
  pendingConflict,
  savingsPulseKey,
  isDarkMode,
  onToggleDarkMode,
  onBack,
  onAddMoreMenu,
  onUpdateQty,
  onApplyBestCombination,
  onRequestSelectVoucher,
  onRequestToggleCoins,
  onSelectPaymentMethod,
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
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200/70 bg-white px-4 py-3.5 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke menu restoran"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F8FA] text-[#111827] transition hover:bg-slate-200/70 active:scale-95 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
            Checkout
          </h1>
          <p className="truncate text-xs text-[#6B7280] dark:text-slate-400">
            {restaurant.name}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#F7F8FA] px-2.5 py-1 text-xs font-semibold text-[#6B7280] dark:bg-slate-800 dark:text-slate-300">
          <ShieldCheck className="h-3.5 w-3.5 text-[#059669] dark:text-emerald-400" />
          Jelas
        </span>
        <button
          type="button"
          onClick={onToggleDarkMode}
          aria-label={isDarkMode ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'}
          title={isDarkMode ? 'Mode Terang' : 'Mode Gelap'}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F7F8FA] text-[#111827] transition hover:bg-slate-200/70 active:scale-95 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          {isDarkMode ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
      </header>

      <main className="flex flex-col gap-4 px-4 pt-4">
        {/* Delivery Address Card */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF5F2] text-[#EE4D2D] dark:bg-[#EE4D2D]/15 dark:text-[#FF785A]">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-bold text-[#111827] dark:text-slate-100">
                {USER_PROFILE.addressTitle}
              </p>
              <p className="mt-0.5 text-xs text-[#6B7280] dark:text-slate-400">
                {USER_PROFILE.addressDetail}
              </p>
              <p className="mt-1.5 text-xs font-semibold text-[#111827] dark:text-slate-200">
                Estimasi tiba {restaurant.etaMinutes} • {restaurant.distanceKm} km
              </p>
            </div>
          </div>
        </section>

        {/* Order Items Card (Editable Qty + compact food thumbnails) */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
              Pesananmu ({totalItems})
            </h2>
            <button
              type="button"
              onClick={onAddMoreMenu}
              className="text-xs font-bold text-[#EE4D2D] hover:underline dark:text-[#FF785A]"
            >
              + Tambah Menu
            </button>
          </div>

          <div className="mt-3 flex flex-col divide-y divide-slate-100 dark:divide-slate-800">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <FoodThumbnail
                    src={item.image}
                    alt={item.name}
                    emoji={item.emoji}
                    fallbackBg={restaurant.theme.bg}
                    className="h-11 w-11 rounded-lg ring-1 ring-slate-900/5 dark:ring-white/10"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#111827] dark:text-slate-100">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B7280] dark:text-slate-400">
                      {formatRupiah(item.price)} × {item.qty} ={' '}
                      <span className="font-semibold text-[#111827] dark:text-slate-200">
                        {formatRupiah(item.price * item.qty)}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2 rounded-xl bg-[#F7F8FA] p-1 dark:bg-slate-800">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(item.id, -1)}
                    aria-label={`Kurangi ${item.name}`}
                    className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#111827] shadow-2xs transition hover:text-[#EE4D2D] active:scale-90 dark:bg-slate-700 dark:text-slate-200"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="min-w-[18px] text-center text-xs font-bold text-[#111827] dark:text-slate-100">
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
              ? 'border-[#059669]/35 bg-[#ECFDF5]/60 dark:border-emerald-500/35 dark:bg-emerald-950/30'
              : 'border-[#EE4D2D]/25 bg-white dark:border-[#EE4D2D]/35 dark:bg-slate-900'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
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
                  <p className="mt-1.5 text-sm font-bold text-[#059669] dark:text-emerald-400">
                    Kamu sudah hemat maksimal{' '}
                    <AnimatedNumber value={totals.totalSavings} />
                  </p>
                ) : (
                  <p className="mt-1.5 text-sm font-bold text-[#059669] dark:text-emerald-400">
                    Bisa hemat{' '}
                    {extraSavingsAvailable > 0
                      ? `${formatRupiah(extraSavingsAvailable)} lebih banyak`
                      : formatRupiah(bestCombination.totals.totalSavings)}
                  </p>
                )
              ) : (
                <p className="mt-1 text-xs text-[#6B7280] dark:text-slate-400">
                  Tambah belanjaan agar voucher promo bisa langsung dipakai.
                </p>
              )}

              <p className="mt-1 text-xs text-[#6B7280] dark:text-slate-400">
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
            className={`mt-3.5 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition active:scale-[0.98] ${
              isOptimalActive
                ? 'cursor-default bg-[#059669]/15 text-[#059669] dark:bg-emerald-500/20 dark:text-emerald-300'
                : (bestCombination?.totals?.totalSavings || 0) <= 0
                  ? 'cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500'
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

        {/* TOP INLINE CONFLICT BANNER WITH 1-CLICK QUICK ACTION ("Ganti ke Voucher Ini") */}
        {pendingConflict && (
          <section
            role="alert"
            className="animate-shake rounded-xl border border-[#D97706]/50 bg-[#FFFBEB] p-4 shadow-xs dark:border-[#D97706]/45 dark:bg-amber-950/40"
          >
            <div className="flex items-start gap-2.5">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]" />
              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#92400E] dark:text-amber-200">
                  Promo Tidak Bisa Digabung
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#92400E] dark:text-amber-100/90">
                  {pendingConflict.message}
                </p>

                {/* Transparent Comparison Box */}
                <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-white/90 p-3 text-xs dark:bg-slate-900/80">
                  <div>
                    <p className="text-[#6B7280] dark:text-slate-400">
                      Pilihan Sekarang
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#059669] dark:text-emerald-400">
                      Hemat {formatRupiah(pendingConflict.currentSavings)}
                    </p>
                  </div>
                  <div className="border-l border-[#D97706]/25 pl-2.5">
                    <p className="text-[#6B7280] dark:text-slate-400">
                      Jika Diganti
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#111827] dark:text-slate-100">
                      Hemat {formatRupiah(pendingConflict.newSavings)}
                    </p>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onResolveConflict}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#EE4D2D] px-3.5 py-2 text-xs font-bold text-white transition hover:bg-[#D73E1F] active:scale-95"
                  >
                    <ArrowRightLeft className="h-3.5 w-3.5" />
                    {pendingConflict.type === 'coins'
                      ? 'Ganti ke Koin Shopee'
                      : 'Ganti ke Voucher Ini'}
                  </button>
                  <button
                    type="button"
                    onClick={onCancelConflict}
                    className="rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#111827] ring-1 ring-slate-200 transition hover:bg-slate-50 active:scale-95 dark:bg-slate-800 dark:text-slate-200 dark:ring-slate-700"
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
            <h2 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
              Voucher Bisa Dipakai ({eligibleVouchers.length})
            </h2>
            <span className="text-xs text-[#6B7280] dark:text-slate-400">
              Diurutkan potongan terbesar
            </span>
          </div>

          {eligibleVouchers.length === 0 ? (
            <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-bold text-[#111827] dark:text-slate-100">
                Belum ada voucher yang memenuhi syarat
              </p>
              <p className="mt-1 text-xs text-[#6B7280] dark:text-slate-400">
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
                    conflictInfo={isConflictTarget ? pendingConflict : null}
                    onSelect={onRequestSelectVoucher}
                    onResolveConflict={onResolveConflict}
                    onCancelConflict={onCancelConflict}
                  />
                );
              })}
            </div>
          )}
        </section>

        {/* KOIN SHOPEE CARD */}
        <section
          className={`rounded-xl border p-4 shadow-xs transition ${
            pendingConflict?.type === 'coins'
              ? 'border-[#D97706] bg-[#FFFBEB] ring-2 ring-[#D97706]/20 dark:border-[#D97706] dark:bg-amber-950/35'
              : useCoins && totals.coinDiscount > 0
                ? 'border-[#EE4D2D] bg-[#FFF5F2] dark:border-[#EE4D2D] dark:bg-[#EE4D2D]/15'
                : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-900'
          }`}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-[#D97706] dark:bg-amber-950/60 dark:text-amber-400">
                <Coins className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-bold leading-snug text-[#059669] dark:text-emerald-400">
                  {totals.isExclusiveActive
                    ? 'Terkunci voucher eksklusif'
                    : `Hemat ${formatRupiah(totals.maxUsableCoins)}`}
                </p>
                <h3 className="mt-0.5 text-sm font-semibold text-[#111827] dark:text-slate-100">
                  Tukarkan Koin Shopee
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280] dark:text-slate-400">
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
                  : 'bg-slate-300 dark:bg-slate-700'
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

        {/* INELIGIBLE VOUCHERS COLLAPSIBLE ACCORDION */}
        {ineligibleVouchers.length > 0 && (
          <section className="rounded-xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setIneligibleOpen((prev) => !prev)}
              aria-expanded={ineligibleOpen}
              className="flex w-full items-center justify-between p-4 text-left"
            >
              <div>
                <h3 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
                  Belum Memenuhi Syarat ({ineligibleVouchers.length})
                </h3>
                <p className="mt-0.5 text-xs text-[#6B7280] dark:text-slate-400">
                  {ineligibleOpen
                    ? 'Sembunyikan voucher yang belum bisa dipakai'
                    : 'Ketuk untuk lihat kekurangan minimal belanja'}
                </p>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F8FA] text-[#6B7280] dark:bg-slate-800 dark:text-slate-300">
                {ineligibleOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </div>
            </button>

            {ineligibleOpen && (
              <div className="flex flex-col gap-3 border-t border-slate-100 bg-[#F7F8FA]/70 p-4 dark:border-slate-800 dark:bg-slate-950/40">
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

        {/* INTERACTIVE PAYMENT METHOD SELECTOR (v1.1.0 Worksheet 13 Iteration) */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
              Metode Pembayaran
            </h2>
            <span className="text-xs text-[#6B7280] dark:text-slate-400">
              Pilih 1 metode
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Pilih metode pembayaran"
            className="mt-3 flex flex-col gap-2.5"
          >
            {PAYMENT_METHODS.map((method) => {
              const Icon = PAYMENT_ICONS[method.id] || Wallet;
              const isSelected = selectedPaymentMethodId === method.id;

              return (
                <button
                  key={method.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onSelectPaymentMethod(method.id)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition active:scale-[0.99] ${
                    isSelected
                      ? 'border-[#EE4D2D] bg-[#FFF5F2] ring-1 ring-[#EE4D2D]/20 dark:border-[#EE4D2D] dark:bg-[#EE4D2D]/15'
                      : 'border-slate-200/80 bg-[#F7F8FA]/60 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                        isSelected
                          ? 'bg-[#EE4D2D] text-white'
                          : 'bg-white text-[#EE4D2D] dark:bg-slate-800 dark:text-[#FF785A]'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-[#111827] dark:text-slate-100">
                          {method.name}
                        </p>
                        <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-semibold text-[#6B7280] ring-1 ring-slate-200/80 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                          {method.badge}
                        </span>
                      </div>
                      <p className="truncate text-xs text-[#6B7280] dark:text-slate-400">
                        {method.subtitle}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                      isSelected
                        ? 'border-[#EE4D2D] bg-[#EE4D2D] text-white'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800'
                    }`}
                  >
                    {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* TRANSPARENT BEFORE-AFTER PRICE SUMMARY */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-[15px] font-bold text-[#111827] dark:text-slate-100">
            Rincian Pembayaran (Before–After)
          </h2>

          <div className="mt-3 flex flex-col gap-2 text-xs text-[#6B7280] dark:text-slate-400">
            <div className="flex items-center justify-between">
              <span>Subtotal Makanan ({totalItems} item)</span>
              <span className="font-semibold text-[#111827] dark:text-slate-200">
                {formatRupiah(totals.subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Ongkos Kirim</span>
              <span className="font-semibold text-[#111827] dark:text-slate-200">
                {formatRupiah(totals.deliveryFee)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Biaya Layanan</span>
              <span className="font-semibold text-[#111827] dark:text-slate-200">
                {formatRupiah(totals.serviceFee)}
              </span>
            </div>

            {/* Original Price Before Discount */}
            <div className="mt-1 flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5 dark:border-slate-700">
              <span className="font-semibold text-[#111827] dark:text-slate-200">
                Harga Awal (Sebelum Diskon)
              </span>
              <span
                className={
                  totals.totalSavings > 0
                    ? 'font-semibold text-[#6B7280] line-through dark:text-slate-500'
                    : 'font-bold text-[#111827] dark:text-slate-100'
                }
              >
                {formatRupiah(totals.originalTotal)}
              </span>
            </div>

            {/* Net Discount Breakdown */}
            <div className="mt-1 flex flex-col gap-1.5 rounded-xl bg-[#F7F8FA] p-3 dark:bg-slate-800/70">
              <p className="text-xs font-bold text-[#111827] dark:text-slate-200">
                Rincian Potongan Bersih
              </p>
              <div className="flex items-center justify-between">
                <span>
                  Voucher Makanan
                  {totals.activeFoodVoucher
                    ? ` (${totals.activeFoodVoucher.title})`
                    : ''}
                </span>
                <span
                  className={
                    totals.foodDiscount > 0
                      ? 'font-bold text-[#059669] dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }
                >
                  {formatDiscount(totals.foodDiscount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>
                  Gratis Ongkir
                  {totals.activeShippingVoucher
                    ? ` (${totals.activeShippingVoucher.title})`
                    : ''}
                </span>
                <span
                  className={
                    totals.shippingDiscount > 0
                      ? 'font-bold text-[#059669] dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }
                >
                  {formatDiscount(totals.shippingDiscount)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Koin Shopee</span>
                <span
                  className={
                    totals.coinDiscount > 0
                      ? 'font-bold text-[#059669] dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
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
                className="animate-savings-pulse mt-1 flex items-center justify-between rounded-xl bg-[#ECFDF5] px-3 py-2.5 dark:bg-emerald-950/50"
              >
                <span className="text-xs font-bold text-[#059669] dark:text-emerald-400">
                  Total Hemat Kamu
                </span>
                <AnimatedNumber
                  value={totals.totalSavings}
                  prefix="Hemat "
                  className="text-sm font-extrabold text-[#059669] dark:text-emerald-400"
                />
              </div>
            )}

            {/* Final Payable Total */}
            <div className="mt-1 flex items-baseline justify-between border-t border-slate-200 pt-3 dark:border-slate-800">
              <span className="text-sm font-bold text-[#111827] dark:text-slate-100">
                Total Bayar Final
              </span>
              <div className="flex items-baseline gap-2">
                {totals.totalSavings > 0 && (
                  <span className="text-xs text-[#6B7280] line-through dark:text-slate-500">
                    {formatRupiah(totals.originalTotal)}
                  </span>
                )}
                <AnimatedNumber
                  value={totals.finalTotal}
                  className="text-lg font-extrabold text-[#111827] dark:text-slate-100"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* STICKY BOTTOM CHECKOUT BAR (Thumb Zone min-h-[48px]) */}
      <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[420px] -translate-x-1/2 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-[0_-6px_24px_rgba(15,23,42,0.08)] backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5">
              {totals.totalSavings > 0 && (
                <>
                  <span className="text-xs font-medium text-[#6B7280] line-through dark:text-slate-500">
                    {formatRupiah(totals.originalTotal)}
                  </span>
                  <span
                    key={`pill-${savingsPulseKey}`}
                    className="animate-savings-pulse inline-flex items-center rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[11px] font-bold text-[#059669] dark:bg-emerald-950/70 dark:text-emerald-400"
                  >
                    <AnimatedNumber
                      value={totals.totalSavings}
                      prefix="Total Hemat "
                    />
                  </span>
                </>
              )}
              {totals.totalSavings === 0 && (
                <span className="text-xs text-[#6B7280] dark:text-slate-400">
                  Total Pembayaran
                </span>
              )}
            </div>

            <AnimatedNumber
              value={totals.finalTotal}
              className="mt-0.5 block text-lg font-extrabold tracking-tight text-[#111827] dark:text-slate-100"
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
