import {
  ArrowLeft,
  Star,
  Clock,
  Tag,
  Plus,
  Minus,
  ShoppingBag,
  AlertCircle,
} from 'lucide-react';
import { formatRupiah } from '../utils/format';

export default function RestaurantMenuView({
  restaurant,
  cartRestaurantId,
  cartItems,
  onBack,
  onAddItem,
  onUpdateQty,
  onGoToCheckout,
  pendingSwitchItem,
  onConfirmSwitchRestaurant,
  onCancelSwitchRestaurant,
}) {
  const isDifferentCartResto =
    cartRestaurantId && cartRestaurantId !== restaurant.id && cartItems.length > 0;

  const getItemQty = (menuId) => {
    if (isDifferentCartResto) return 0;
    const found = cartItems.find((item) => item.id === menuId);
    return found ? found.qty : 0;
  };

  const totalItemsInThisResto = isDifferentCartResto
    ? 0
    : cartItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotalThisResto = isDifferentCartResto
    ? 0
    : cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="flex flex-1 flex-col pb-28">
      {/* Top Sticky Nav */}
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-slate-200/70 bg-white px-4 py-3.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Kembali ke eksplorasi"
          className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F8FA] text-slate-700 transition hover:bg-slate-200/70 active:scale-95"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-[15px] font-bold text-slate-900">
            {restaurant.name}
          </h1>
          <p className="text-xs text-slate-500">
            {restaurant.distanceKm} km • {restaurant.etaMinutes} • Ongkir{' '}
            {formatRupiah(restaurant.deliveryFee)}
          </p>
        </div>
      </header>

      <main className="flex flex-col gap-4 px-4 pt-4">
        {/* Restaurant Summary Card */}
        <section className="rounded-xl border border-slate-100 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl"
              style={{ backgroundColor: restaurant.theme.bg }}
            >
              {restaurant.theme.emoji}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
                  <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                  {restaurant.rating} ({restaurant.reviews})
                </span>
                <span className="text-xs text-slate-300">•</span>
                <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="h-3 w-3" />
                  {restaurant.etaMinutes}
                </span>
              </div>
              <div className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#FFF5F2] px-2.5 py-1 text-xs font-bold text-[#EE4D2D]">
                <Tag className="h-3.5 w-3.5" />
                {restaurant.promoLabel}
              </div>
            </div>
          </div>
        </section>

        {/* Friendly Inline Warning if switching restaurants */}
        {pendingSwitchItem && (
          <div className="animate-shake rounded-2xl border border-amber-300 bg-amber-50 p-4">
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div className="flex-1">
                <p className="text-sm font-bold text-amber-950">
                  Ganti restoran di keranjang?
                </p>
                <p className="mt-1 text-xs leading-relaxed text-amber-900">
                  Keranjangmu masih berisi pesanan dari restoran lain. Menambahkan{' '}
                  <strong>{pendingSwitchItem.name}</strong> akan mengganti isi
                  keranjang sebelumnya.
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onConfirmSwitchRestaurant}
                    className="rounded-lg bg-[#EE4D2D] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#D73E1F]"
                  >
                    Ya, Ganti Keranjang
                  </button>
                  <button
                    type="button"
                    onClick={onCancelSwitchRestaurant}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                  >
                    Batal
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Menu Section Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-bold text-slate-900">Daftar Menu</h2>
          <span className="text-xs text-slate-500">
            {restaurant.menu.length} pilihan
          </span>
        </div>

        {/* Menu Cards (gap-3, p-4, max 3 typography levels) */}
        <div className="flex flex-col gap-3">
          {restaurant.menu.map((item) => {
            const qty = getItemQty(item.id);

            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-white p-4 shadow-xs"
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-2xl"
                    style={{ backgroundColor: restaurant.theme.bg }}
                  >
                    {item.emoji}
                  </div>
                  <div className="min-w-0 flex-1">
                    {/* Level 1: Judul Tebal */}
                    <h3 className="text-[15px] font-bold leading-snug text-slate-900">
                      {item.name}
                    </h3>
                    {/* Level 3: Deskripsi ringkas abu-abu */}
                    <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">
                      {item.description}
                    </p>
                    {/* Level 2: Harga */}
                    <div className="mt-2 flex items-center gap-2">
                      <span className="text-sm font-bold text-slate-900">
                        {formatRupiah(item.price)}
                      </span>
                      {item.tag && (
                        <span className="rounded-md bg-[#F7F8FA] px-2 py-0.5 text-xs font-medium text-slate-600">
                          {item.tag}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Add / Stepper Controls */}
                <div className="shrink-0">
                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddItem(restaurant.id, item)}
                      className="flex items-center gap-1 rounded-xl border border-[#EE4D2D] bg-[#FFF5F2] px-3 py-2 text-xs font-bold text-[#EE4D2D] transition hover:bg-[#EE4D2D] hover:text-white active:scale-95"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Tambah
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 rounded-xl bg-[#FFF5F2] p-1">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.id, -1)}
                        aria-label={`Kurangi ${item.name}`}
                        className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-[#EE4D2D] shadow-2xs transition active:scale-90"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[20px] text-center text-sm font-bold text-slate-900">
                        {qty}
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
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Sticky Bottom Cart CTA (Thumb Zone) */}
      {totalItemsInThisResto > 0 && (
        <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[420px] -translate-x-1/2 border-t border-slate-200/80 bg-white/95 p-4 backdrop-blur-md">
          <button
            type="button"
            onClick={onGoToCheckout}
            className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#EE4D2D] px-4 py-3 text-white shadow-md shadow-[#EE4D2D]/25 transition hover:bg-[#D73E1F] active:scale-[0.99]"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/20">
                <ShoppingBag className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="text-xs font-medium text-white/90">
                  {totalItemsInThisResto} item di keranjang
                </p>
                <p className="text-sm font-bold">{formatRupiah(subtotalThisResto)}</p>
              </div>
            </div>
            <span className="rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold">
              Lanjut Checkout →
            </span>
          </button>
        </div>
      )}
    </div>
  );
}
