import { Check, Layers, Ban, Truck, Ticket, PlusCircle } from 'lucide-react';
import { formatRupiah } from '../utils/format';

/**
 * VoucherCard strictly follows DESIGN-SYSTEM.md & INTERACTION-SPEC.md:
 * - Clean white card with p-4 (16px) padding & rounded-xl (12px) radius
 * - Valid Selection: border #EE4D2D, background #FFF5F2, active check icon
 * - Conflict Target: border #D97706
 * - Ineligible State: disabled card inside collapsible accordion with exact shortfall
 * - Strictly 3 typography levels:
 *   1) Nominal Hemat (Bold, 16px / text-base) — primary visual focus (#059669)
 *   2) Judul Voucher (SemiBold, 14px / text-sm) — promo context (#111827)
 *   3) Syarat Ringkas (Regular, 12px / text-xs) — muted gray (#6B7280)
 */
export default function VoucherCard({
  voucher,
  isSelected,
  isConflictTarget,
  onSelect,
  onAddMoreItems,
}) {
  const isShipping = voucher.category === 'shipping';
  const Icon = isShipping ? Truck : Ticket;

  if (!voucher.eligible) {
    return (
      <div
        aria-disabled="true"
        className="rounded-xl border border-slate-200/80 bg-white/80 p-4 opacity-85"
      >
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-[#6B7280]">
            <Icon className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            {/* Level 1: Potensi Hemat (Bold, 16px) */}
            <p className="text-base font-bold leading-snug text-[#6B7280]">
              Potensi Hemat {formatRupiah(voucher.potentialSavings)}
            </p>

            {/* Level 2: Judul Voucher (SemiBold, 14px) */}
            <h4 className="mt-0.5 text-sm font-semibold text-[#111827]/75">
              {voucher.title}
            </h4>

            {/* Level 3: Syarat Ringkas (Regular, 12px) */}
            <p className="mt-1 text-xs font-normal text-[#6B7280]">
              {voucher.shortCondition}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D97706]/25 bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]">
              <span className="font-medium">
                Tambah {formatRupiah(voucher.shortfall)} lagi untuk pakai voucher ini
              </span>
              {onAddMoreItems && (
                <button
                  type="button"
                  onClick={onAddMoreItems}
                  className="inline-flex items-center gap-1 font-semibold text-[#EE4D2D] hover:underline"
                >
                  <PlusCircle className="h-3.5 w-3.5" />
                  Tambah menu
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(voucher)}
      aria-pressed={isSelected}
      className={`w-full rounded-xl border p-4 text-left transition active:scale-[0.99] ${
        isConflictTarget
          ? 'border-[#D97706] bg-[#FFFBEB] ring-2 ring-[#D97706]/20'
          : isSelected
            ? 'border-[#EE4D2D] bg-[#FFF5F2] shadow-xs ring-1 ring-[#EE4D2D]/20'
            : 'border-slate-200/80 bg-white hover:border-slate-300'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Category Icon */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            isSelected
              ? 'bg-[#EE4D2D] text-white'
              : isShipping
                ? 'bg-sky-50 text-sky-600'
                : 'bg-[#FFF5F2] text-[#EE4D2D]'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Content — Strictly 3 Typography Levels (DESIGN-SYSTEM.md §2) */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            {/* Level 1: Nominal Hemat (Bold, 16px) — Primary Visual Focus */}
            <p className="text-base font-bold leading-snug text-[#059669]">
              Hemat {formatRupiah(voucher.realSavings)}
            </p>

            {/* Active Check Indicator */}
            <div
              className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                isSelected
                  ? 'border-[#EE4D2D] bg-[#EE4D2D] text-white'
                  : 'border-slate-300 bg-white'
              }`}
            >
              {isSelected && <Check className="h-3 w-3 stroke-[3]" />}
            </div>
          </div>

          {/* Level 2: Judul Voucher (SemiBold, 14px) */}
          <h4 className="mt-0.5 text-sm font-semibold text-[#111827]">
            {voucher.title}
          </h4>

          {/* Level 3: Syarat Ringkas (Regular, 12px, abu-abu #6B7280) */}
          <p className="mt-1 text-xs font-normal text-[#6B7280]">
            {voucher.shortCondition}
          </p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            {voucher.stackable ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-[#111827]">
                <Layers className="h-3 w-3 text-[#6B7280]" />
                Bisa Digabung
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-2.5 py-0.5 font-medium text-[#D97706] ring-1 ring-[#D97706]/25">
                <Ban className="h-3 w-3 text-[#D97706]" />
                Tidak Bisa Digabung
              </span>
            )}
            <span className="text-[#6B7280]">
              {isShipping ? 'Gratis Ongkir' : 'Diskon Makanan'}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
