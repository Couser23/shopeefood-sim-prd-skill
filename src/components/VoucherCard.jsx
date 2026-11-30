import { Check, Layers, Ban, Truck, Ticket, PlusCircle } from 'lucide-react';
import { formatRupiah } from '../utils/format';

/**
 * VoucherCard adheres strictly to SKILL.md:
 * - Clean white card with p-4 (16px) padding
 * - Max 3 typography size levels:
 *   1) text-[15px] font-bold (Judul Tebal)
 *   2) text-sm font-bold text-[#059669] (Nominal Hemat Menyolok)
 *   3) text-xs text-slate-500 (Syarat Ringkas & Stackability)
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
      <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 opacity-90">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-400">
            <Icon className="h-5 w-5" />
          </div>

          <div className="min-w-0 flex-1">
            {/* Level 1: Judul Tebal */}
            <h4 className="text-[15px] font-bold text-slate-700">
              {voucher.title}
            </h4>

            {/* Level 2: Potensi Hemat */}
            <p className="mt-0.5 text-sm font-bold text-slate-500">
              Potensi hemat {formatRupiah(voucher.potentialSavings)}
            </p>

            {/* Level 3: Syarat Ringkas & Kekurangan Belanja */}
            <p className="mt-1 text-xs text-slate-500">
              {voucher.shortCondition}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-50/90 px-3 py-2 text-xs text-amber-900">
              <span className="font-semibold">
                Tambah {formatRupiah(voucher.shortfall)} lagi untuk pakai voucher ini
              </span>
              {onAddMoreItems && (
                <button
                  type="button"
                  onClick={onAddMoreItems}
                  className="inline-flex items-center gap-1 font-bold text-[#EE4D2D] hover:underline"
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
      className={`w-full rounded-2xl border p-4 text-left transition active:scale-[0.99] ${
        isConflictTarget
          ? 'border-amber-400 bg-amber-50/40 ring-2 ring-amber-200'
          : isSelected
            ? 'border-[#EE4D2D] bg-[#FFF1EE]/45 shadow-xs ring-1 ring-[#EE4D2D]/20'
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
                : 'bg-[#FFF1EE] text-[#EE4D2D]'
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>

        {/* Content — Strictly 3 Typography Sizes */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            {/* Level 1: Judul Tebal */}
            <h4 className="text-[15px] font-bold leading-snug text-slate-900">
              {voucher.title}
            </h4>

            {/* Selection Indicator */}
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

          {/* Level 2: Real Rupiah Savings Highlighted in Emerald #059669 */}
          <p className="mt-1 text-sm font-bold text-[#059669]">
            Hemat {formatRupiah(voucher.realSavings)}
          </p>

          {/* Level 3: Upfront Conditions & Stackability Pill */}
          <p className="mt-1 text-xs text-slate-500">{voucher.shortCondition}</p>

          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            {voucher.stackable ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-semibold text-slate-700">
                <Layers className="h-3 w-3 text-slate-500" />
                Bisa Digabung
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100/90 px-2.5 py-0.5 font-semibold text-amber-900">
                <Ban className="h-3 w-3 text-amber-700" />
                Tidak Bisa Digabung
              </span>
            )}
            <span className="text-slate-400">
              {isShipping ? 'Gratis Ongkir' : 'Diskon Makanan'}
            </span>
          </div>
        </div>
      </div>
    </button>
  );
}
