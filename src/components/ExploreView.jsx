import { useState } from 'react';
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Star,
  Clock,
  Tag,
  ChevronRight,
  Sparkles,
  X,
} from 'lucide-react';
import { BUDGET_PRESETS, USER_PROFILE } from '../data/mockData';
import { formatRupiah } from '../utils/format';

export default function ExploreView({
  restaurants,
  onSelectRestaurant,
  onQuickSimulate,
  cartCount,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPreset, setSelectedPreset] = useState('all');
  const [showCustomBudget, setShowCustomBudget] = useState(false);
  const [minBudget, setMinBudget] = useState(0);
  const [maxBudget, setMaxBudget] = useState(100000);

  const handlePresetClick = (preset) => {
    setSelectedPreset(preset.id);
    setMinBudget(preset.min);
    setMaxBudget(preset.max);
  };

  const handleCustomChange = (type, rawVal) => {
    const num = Math.max(0, Number(rawVal.replace(/\D/g, '')) || 0);
    setSelectedPreset('custom');
    if (type === 'min') {
      setMinBudget(num);
    } else {
      setMaxBudget(num);
    }
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedPreset('all');
    setMinBudget(0);
    setMaxBudget(100000);
    setShowCustomBudget(false);
  };

  const isBudgetActive = selectedPreset !== 'all';

  const filteredRestaurants = restaurants
    .map((resto) => {
      const matchingMenu = resto.menu.filter((item) => {
        const withinBudget =
          item.price >= minBudget &&
          (maxBudget === 0 ? true : item.price <= maxBudget);
        const matchesQuery =
          !searchQuery.trim() ||
          resto.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          resto.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.name.toLowerCase().includes(searchQuery.toLowerCase());
        return withinBudget && matchesQuery;
      });
      return { ...resto, matchingMenu };
    })
    .filter((resto) => resto.matchingMenu.length > 0);

  return (
    <div className="flex flex-1 flex-col pb-24">
      {/* Top Brand Header */}
      <header className="sticky top-0 z-20 bg-[#EE4D2D] px-4 pt-4 pb-4 text-white shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/15">
              <MapPin className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-medium text-white/80">
                Antar ke • {USER_PROFILE.name}
              </p>
              <p className="truncate text-sm font-bold leading-tight">
                {USER_PROFILE.addressTitle}
              </p>
            </div>
          </div>

          {cartCount === 0 && (
            <button
              type="button"
              onClick={onQuickSimulate}
              className="flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-white/30 active:scale-95"
              title="Langsung coba skenario checkout Dimas"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Demo Cepat
            </button>
          )}
        </div>

        {/* Search bar */}
        <div className="mt-3 flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari ayam geprek, mie, kopi..."
              className="w-full rounded-xl bg-white py-2.5 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-white/60"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus pencarian"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setShowCustomBudget((prev) => !prev)}
            className={`flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition active:scale-95 ${
              showCustomBudget || selectedPreset === 'custom'
                ? 'bg-slate-900 text-white'
                : 'bg-white text-slate-700'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Budget
          </button>
        </div>
      </header>

      {/* Budget Filter Strip */}
      <section className="border-b border-slate-200/70 bg-white px-4 py-3">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
          {BUDGET_PRESETS.map((preset) => {
            const active = selectedPreset === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
                  active
                    ? 'bg-[#EE4D2D] text-white shadow-xs'
                    : 'bg-[#F7F8FA] text-slate-600 hover:bg-slate-200/70'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {/* Custom Min-Max Budget Panel */}
        {showCustomBudget && (
          <div className="mt-3 rounded-xl border border-slate-200 bg-[#F7F8FA] p-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800">
                Filter Rentang Harga Menu
              </span>
              {isBudgetActive && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-semibold text-[#EE4D2D]"
                >
                  Reset
                </button>
              )}
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <div>
                <label className="text-[11px] font-medium text-slate-500">
                  Harga Minimal
                </label>
                <div className="mt-1 flex items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 focus-within:border-[#EE4D2D]">
                  <span className="text-xs font-semibold text-slate-400">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={minBudget === 0 ? '' : minBudget}
                    placeholder="0"
                    onChange={(e) => handleCustomChange('min', e.target.value)}
                    className="ml-1 w-full text-xs font-semibold text-slate-800 focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-medium text-slate-500">
                  Harga Maksimal
                </label>
                <div className="mt-1 flex items-center rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 focus-within:border-[#EE4D2D]">
                  <span className="text-xs font-semibold text-slate-400">Rp</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={maxBudget === 0 ? '' : maxBudget}
                    placeholder="50000"
                    onChange={(e) => handleCustomChange('max', e.target.value)}
                    className="ml-1 w-full text-xs font-semibold text-slate-800 focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-2.5">
              <input
                type="range"
                min="5000"
                max="50000"
                step="1000"
                value={Math.min(Math.max(maxBudget, 5000), 50000)}
                onChange={(e) => handleCustomChange('max', e.target.value)}
                className="h-1.5 w-full cursor-pointer accent-[#EE4D2D]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500">
                <span>Rp5.000</span>
                <span className="font-semibold text-slate-700">
                  Budget: {formatRupiah(minBudget)} – {formatRupiah(maxBudget)}
                </span>
                <span>Rp50.000</span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Main Content */}
      <main className="flex flex-col gap-4 px-4 pt-4">
        {/* Section Heading */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[15px] font-bold text-slate-900">
              Restoran Terdekat & Promo Transparan
            </h1>
            <p className="text-xs text-slate-500">
              Batas maksimal diskon ditampilkan jelas sejak awal
            </p>
          </div>
          <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 shadow-2xs">
            {filteredRestaurants.length} resto
          </span>
        </div>

        {/* Restaurant Cards (Strict: gap-3/gap-4, p-4, max 3 type levels) */}
        {filteredRestaurants.length === 0 ? (
          <div className="rounded-2xl bg-white p-6 text-center shadow-xs">
            <p className="text-[15px] font-bold text-slate-900">
              Belum ada menu sesuai budget
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Coba naikkan batas harga maksimal atau hapus kata kunci pencarian.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-[#EE4D2D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#D73E1F]"
            >
              Tampilkan Semua Restoran
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filteredRestaurants.map((resto) => {
              const lowestPrice = Math.min(
                ...resto.matchingMenu.map((m) => m.price)
              );

              return (
                <button
                  key={resto.id}
                  type="button"
                  onClick={() => onSelectRestaurant(resto.id)}
                  className="group w-full rounded-2xl border border-slate-100 bg-white p-4 text-left shadow-xs transition hover:border-[#EE4D2D]/30 hover:shadow-sm active:scale-[0.99]"
                >
                  <div className="flex items-start gap-3.5">
                    {/* Appetizing Food Avatar */}
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner"
                      style={{ backgroundColor: resto.theme.bg }}
                    >
                      <span role="img" aria-label={resto.category}>
                        {resto.theme.emoji}
                      </span>
                    </div>

                    {/* Details — Max 3 Typography Levels */}
                    <div className="min-w-0 flex-1">
                      {/* Level 1: Judul Tebal */}
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="truncate text-[15px] font-bold text-slate-900 group-hover:text-[#EE4D2D]">
                          {resto.name}
                        </h2>
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-[#EE4D2D]" />
                      </div>

                      {/* Level 3: Ringkas abu-abu */}
                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-0.5 font-semibold text-slate-700">
                          <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                          {resto.rating}
                        </span>
                        <span>•</span>
                        <span>{resto.distanceKm} km</span>
                        <span>•</span>
                        <span className="inline-flex items-center gap-0.5">
                          <Clock className="h-3 w-3" />
                          {resto.etaMinutes}
                        </span>
                      </div>

                      {/* Level 2: Transparent Promo Label & Starting Price */}
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1 rounded-lg bg-[#FFF1EE] px-2.5 py-1 text-xs font-bold text-[#EE4D2D]">
                          <Tag className="h-3 w-3" />
                          {resto.promoLabel}
                        </span>
                      </div>

                      {/* Level 3: Ongkir & Menu budget match */}
                      <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                        <span>
                          Mulai{' '}
                          <strong className="font-semibold text-slate-700">
                            {formatRupiah(lowestPrice)}
                          </strong>
                          {isBudgetActive &&
                            ` (${resto.matchingMenu.length} menu cocok)`}
                        </span>
                        <span>Ongkir {formatRupiah(resto.deliveryFee)}</span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
