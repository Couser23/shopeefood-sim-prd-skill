import { useEffect, useMemo, useRef, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import {
  PAYMENT_METHODS,
  RESTAURANTS,
  USER_PROFILE,
  VOUCHERS,
} from './data/mockData';
import {
  evaluateVoucher,
  calculateCheckoutTotals,
  findBestVoucherCombination,
  isBestCombinationActive,
  validateVoucherSelection,
} from './utils/voucherEngine';
import { formatRupiah } from './utils/format';
import ExploreView from './components/ExploreView';
import RestaurantMenuView from './components/RestaurantMenuView';
import CheckoutView from './components/CheckoutView';
import OrderConfirmationModal from './components/OrderConfirmationModal';
import Toast from './components/Toast';

export default function App() {
  // Navigation views: 'explore' | 'restaurant' | 'checkout'
  const [view, setView] = useState('explore');
  const [activeRestaurantId, setActiveRestaurantId] = useState(null);

  // Dark Mode state (persisted in localStorage)
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      return localStorage.getItem('shopeefood-dark-mode') === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
    try {
      localStorage.setItem('shopeefood-dark-mode', String(isDarkMode));
    } catch {
      // Ignore storage restrictions
    }
  }, [isDarkMode]);

  // Cart state
  const [cartRestaurantId, setCartRestaurantId] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [pendingSwitchItem, setPendingSwitchItem] = useState(null);

  // Voucher, Coins & Payment Method selection state
  const [selectedFoodVoucherId, setSelectedFoodVoucherId] = useState(null);
  const [selectedShippingVoucherId, setSelectedShippingVoucherId] = useState(null);
  const [useCoins, setUseCoins] = useState(false);
  const [selectedPaymentMethodId, setSelectedPaymentMethodId] = useState(
    PAYMENT_METHODS[0].id
  );

  // Inline friendly conflict warning state (never silently reset vouchers!)
  const [pendingConflict, setPendingConflict] = useState(null);

  // Feedback micro-interactions
  const [toast, setToast] = useState(null);
  const [savingsPulseKey, setSavingsPulseKey] = useState(0);
  const [orderSummary, setOrderSummary] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type, id: Date.now() });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2600);
  };

  const triggerSavingsPulse = () => {
    setSavingsPulseKey((prev) => prev + 1);
  };

  const handleToggleDarkMode = () => {
    setIsDarkMode((prev) => {
      const next = !prev;
      showToast(next ? 'Mode gelap aktif' : 'Mode terang aktif', 'info');
      return next;
    });
  };

  const cartRestaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === cartRestaurantId) || null,
    [cartRestaurantId]
  );

  const activeRestaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === activeRestaurantId) || null,
    [activeRestaurantId]
  );

  const selectedPaymentMethod = useMemo(
    () =>
      PAYMENT_METHODS.find((m) => m.id === selectedPaymentMethodId) ||
      PAYMENT_METHODS[0],
    [selectedPaymentMethodId]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  const totalCartItems = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );

  const deliveryFee = cartRestaurant?.deliveryFee || 0;
  const serviceFee = cartRestaurant?.serviceFee || 0;

  // Evaluate all vouchers dynamically for current cart
  const evaluatedVouchers = useMemo(
    () => VOUCHERS.map((v) => evaluateVoucher(v, subtotal, deliveryFee)),
    [subtotal, deliveryFee]
  );

  // Compute current totals
  const totals = useMemo(
    () =>
      calculateCheckoutTotals({
        subtotal,
        deliveryFee,
        serviceFee,
        selectedFoodVoucherId,
        selectedShippingVoucherId,
        useCoins,
        availableCoins: USER_PROFILE.shopeeCoins,
      }),
    [
      subtotal,
      deliveryFee,
      serviceFee,
      selectedFoodVoucherId,
      selectedShippingVoucherId,
      useCoins,
    ]
  );

  // Compute guaranteed optimal combination
  const bestCombination = useMemo(
    () =>
      findBestVoucherCombination({
        subtotal,
        deliveryFee,
        serviceFee,
        availableCoins: USER_PROFILE.shopeeCoins,
      }),
    [subtotal, deliveryFee, serviceFee]
  );

  const isOptimalActive = useMemo(
    () => isBestCombinationActive(totals, bestCombination),
    [totals, bestCombination]
  );

  // Clean up any vouchers that become ineligible when subtotal decreases
  const sanitizeVouchersAfterCartChange = (nextItems, nextDeliveryFee) => {
    const nextSubtotal = nextItems.reduce(
      (sum, item) => sum + item.price * item.qty,
      0
    );
    const removedNames = [];

    if (selectedFoodVoucherId) {
      const fv = VOUCHERS.find((v) => v.id === selectedFoodVoucherId);
      if (fv && nextSubtotal < fv.minSpend) {
        setSelectedFoodVoucherId(null);
        removedNames.push(fv.title);
      }
    }
    if (selectedShippingVoucherId) {
      const sv = VOUCHERS.find((v) => v.id === selectedShippingVoucherId);
      if (sv && nextSubtotal < sv.minSpend) {
        setSelectedShippingVoucherId(null);
        removedNames.push(sv.title);
      }
    }

    if (removedNames.length > 0 && nextSubtotal > 0) {
      showToast(
        `${removedNames.join(' & ')} dipindahkan ke "Belum Memenuhi Syarat" karena minimal belanja belum cukup.`,
        'warning'
      );
    }
    setPendingConflict(null);
    return nextDeliveryFee;
  };

  // Cart handlers
  const handleAddItem = (restaurantId, menuItem) => {
    if (
      cartRestaurantId &&
      cartRestaurantId !== restaurantId &&
      cartItems.length > 0
    ) {
      setPendingSwitchItem({ restaurantId, item: menuItem });
      return;
    }

    setCartRestaurantId(restaurantId);
    setCartItems((prev) => {
      const existing = prev.find((i) => i.id === menuItem.id);
      if (existing) {
        return prev.map((i) =>
          i.id === menuItem.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...menuItem, qty: 1 }];
    });
    showToast(`${menuItem.name} ditambahkan ke keranjang`, 'info');
  };

  const handleConfirmSwitchRestaurant = () => {
    if (!pendingSwitchItem) return;
    const { restaurantId, item } = pendingSwitchItem;
    setCartRestaurantId(restaurantId);
    setCartItems([{ ...item, qty: 1 }]);
    setSelectedFoodVoucherId(null);
    setSelectedShippingVoucherId(null);
    setUseCoins(false);
    setPendingConflict(null);
    setPendingSwitchItem(null);
    showToast(`Keranjang diganti dengan ${item.name}`, 'info');
  };

  const handleUpdateQty = (itemId, delta) => {
    const nextItems = cartItems
      .map((item) =>
        item.id === itemId ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0);

    setCartItems(nextItems);
    sanitizeVouchersAfterCartChange(nextItems, deliveryFee);

    if (nextItems.length === 0) {
      setCartRestaurantId(null);
      setSelectedFoodVoucherId(null);
      setSelectedShippingVoucherId(null);
      setUseCoins(false);
      if (view === 'checkout') {
        setView('restaurant');
        showToast('Keranjang kosong. Yuk pilih menu dulu!', 'info');
      }
    }
  };

  // Quick Demo preset (Dimas Pratama scenario: Rp43.000 at Ayam Geprek Mas Bimo)
  const handleQuickSimulate = () => {
    const resto = RESTAURANTS[0];
    const item1 = resto.menu[0];
    const item2 = resto.menu[1];
    setActiveRestaurantId(resto.id);
    setCartRestaurantId(resto.id);
    setCartItems([
      { ...item1, qty: 1 },
      { ...item2, qty: 1 },
    ]);
    setSelectedFoodVoucherId(null);
    setSelectedShippingVoucherId(null);
    setUseCoins(false);
    setPendingConflict(null);
    setView('checkout');
    showToast(
      'Keranjang demo Dimas siap! Coba tekan "Gunakan Kombinasi Termurah".',
      'info'
    );
  };

  // Smart Auto-Apply Best Voucher
  const handleApplyBestCombination = () => {
    if (!bestCombination || bestCombination.totals.totalSavings <= 0) return;

    setSelectedFoodVoucherId(bestCombination.selectedFoodVoucherId);
    setSelectedShippingVoucherId(bestCombination.selectedShippingVoucherId);
    setUseCoins(bestCombination.useCoins);
    setPendingConflict(null);
    triggerSavingsPulse();

    showToast(
      `Kombinasi Terbaik Aktif! Kamu hemat ${formatRupiah(bestCombination.totals.totalSavings)}.`,
      'success'
    );
  };

  // Manual Voucher Selection with Friendly Inline Conflict Detection (via voucherEngine)
  const handleRequestSelectVoucher = (voucher) => {
    const validation = validateVoucherSelection({
      voucher,
      subtotal,
      deliveryFee,
      serviceFee,
      selectedFoodVoucherId,
      selectedShippingVoucherId,
      useCoins,
      availableCoins: USER_PROFILE.shopeeCoins,
    });

    if (validation.action === 'ignore') return;

    if (validation.action === 'deselect') {
      setSelectedFoodVoucherId(validation.nextSelection.selectedFoodVoucherId);
      setSelectedShippingVoucherId(
        validation.nextSelection.selectedShippingVoucherId
      );
      setPendingConflict(null);
      showToast(`${voucher.title} dilepas`, 'info');
      return;
    }

    if (validation.hasConflict) {
      setPendingConflict({
        type: 'voucher',
        targetVoucherId: voucher.id,
        message: validation.reason,
        currentSavings: validation.currentSavings,
        newSavings: validation.newSavings,
        applyResolution: () => {
          setSelectedFoodVoucherId(
            validation.nextSelection.selectedFoodVoucherId
          );
          setSelectedShippingVoucherId(
            validation.nextSelection.selectedShippingVoucherId
          );
          setUseCoins(validation.nextSelection.useCoins);
          triggerSavingsPulse();
          showToast(
            `Berhasil beralih ke ${voucher.title} (Hemat ${formatRupiah(validation.newSavings)})`,
            'info'
          );
        },
      });
      return;
    }

    setSelectedFoodVoucherId(validation.nextSelection.selectedFoodVoucherId);
    setSelectedShippingVoucherId(
      validation.nextSelection.selectedShippingVoucherId
    );
    setPendingConflict(null);
    triggerSavingsPulse();
    showToast(
      `${voucher.title} dipasang (Hemat ${formatRupiah(voucher.realSavings)})`,
      'success'
    );
  };

  // Toggle Koin Shopee with Friendly Inline Conflict Check
  const handleRequestToggleCoins = () => {
    if (useCoins && !totals.isExclusiveActive) {
      setUseCoins(false);
      setPendingConflict(null);
      showToast('Koin Shopee dinonaktifkan', 'info');
      return;
    }

    if (totals.isExclusiveActive) {
      const exclusiveVoucher =
        totals.activeFoodVoucher && !totals.activeFoodVoucher.stackable
          ? totals.activeFoodVoucher
          : totals.activeShippingVoucher;

      const simulatedNew = calculateCheckoutTotals({
        subtotal,
        deliveryFee,
        serviceFee,
        selectedFoodVoucherId: null,
        selectedShippingVoucherId: null,
        useCoins: true,
        availableCoins: USER_PROFILE.shopeeCoins,
      });

      setPendingConflict({
        type: 'coins',
        targetVoucherId: null,
        message: `Koin Shopee tidak bisa digabung dengan "${exclusiveVoucher?.title}". Aktifkan Koin Shopee akan melepas voucher eksklusif tersebut.`,
        currentSavings: totals.totalSavings,
        newSavings: simulatedNew.totalSavings,
        applyResolution: () => {
          setSelectedFoodVoucherId(null);
          setSelectedShippingVoucherId(null);
          setUseCoins(true);
          triggerSavingsPulse();
          showToast('Voucher eksklusif dilepas & Koin Shopee diaktifkan', 'info');
        },
      });
      return;
    }

    setUseCoins(true);
    setPendingConflict(null);
    triggerSavingsPulse();
    showToast(
      `Koin Shopee aktif (Hemat ${formatRupiah(totals.maxUsableCoins)})`,
      'success'
    );
  };

  const handleSelectPaymentMethod = (methodId) => {
    setSelectedPaymentMethodId(methodId);
    const chosen = PAYMENT_METHODS.find((m) => m.id === methodId);
    if (chosen) {
      showToast(`Metode pembayaran: ${chosen.name}`, 'info');
    }
  };

  const handleResolveConflict = () => {
    if (pendingConflict?.applyResolution) {
      pendingConflict.applyResolution();
    }
    setPendingConflict(null);
  };

  const handlePlaceOrder = () => {
    if (!cartRestaurant || cartItems.length === 0) return;
    const randomId = `SF-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSummary({
      orderId: randomId,
      restaurant: cartRestaurant,
      items: cartItems,
      totals,
      paymentMethod: selectedPaymentMethod,
    });
  };

  const handleResetSimulation = () => {
    setOrderSummary(null);
    setCartItems([]);
    setCartRestaurantId(null);
    setActiveRestaurantId(null);
    setSelectedFoodVoucherId(null);
    setSelectedShippingVoucherId(null);
    setUseCoins(false);
    setSelectedPaymentMethodId(PAYMENT_METHODS[0].id);
    setPendingConflict(null);
    setPendingSwitchItem(null);
    setView('explore');
    showToast('Simulasi direset. Silakan eksplorasi pesanan baru!', 'info');
  };

  return (
    <div className="min-h-screen w-full bg-slate-200/75 transition-colors dark:bg-slate-950 sm:py-0">
      {/* Strict Mobile-First Container (SKILL.md Rule 1 & DESIGN-SYSTEM.md) */}
      <div className="relative mx-auto flex min-h-screen w-full max-w-[420px] flex-col bg-[#F7F8FA] shadow-xl transition-colors dark:bg-[#111827]">
        <Toast toast={toast} />

        {view === 'explore' && (
          <>
            <ExploreView
              restaurants={RESTAURANTS}
              cartCount={totalCartItems}
              isDarkMode={isDarkMode}
              onToggleDarkMode={handleToggleDarkMode}
              onSelectRestaurant={(id) => {
                setActiveRestaurantId(id);
                setPendingSwitchItem(null);
                setView('restaurant');
              }}
              onQuickSimulate={handleQuickSimulate}
            />

            {/* Floating Sticky Bottom Cart Bar on Explore if cart has items */}
            {totalCartItems > 0 && cartRestaurant && (
              <div className="fixed bottom-0 left-1/2 z-30 w-full max-w-[420px] -translate-x-1/2 border-t border-slate-200/80 bg-white/95 p-4 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/95">
                <button
                  type="button"
                  onClick={() => setView('checkout')}
                  className="flex min-h-[48px] w-full items-center justify-between rounded-xl bg-[#EE4D2D] px-4 py-3 text-white shadow-md shadow-[#EE4D2D]/25 transition hover:bg-[#D73E1F] active:scale-[0.99]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/20">
                      <ShoppingBag className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 text-left">
                      <p className="truncate text-xs font-medium text-white/90">
                        {totalCartItems} item • {cartRestaurant.name}
                      </p>
                      <p className="text-sm font-bold">
                        {formatRupiah(subtotal)}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-bold">
                    Checkout →
                  </span>
                </button>
              </div>
            )}
          </>
        )}

        {view === 'restaurant' && activeRestaurant && (
          <RestaurantMenuView
            restaurant={activeRestaurant}
            cartRestaurantId={cartRestaurantId}
            cartItems={cartItems}
            isDarkMode={isDarkMode}
            onToggleDarkMode={handleToggleDarkMode}
            onBack={() => {
              setPendingSwitchItem(null);
              setView('explore');
            }}
            onAddItem={handleAddItem}
            onUpdateQty={handleUpdateQty}
            onGoToCheckout={() => setView('checkout')}
            pendingSwitchItem={pendingSwitchItem?.item || null}
            onConfirmSwitchRestaurant={handleConfirmSwitchRestaurant}
            onCancelSwitchRestaurant={() => setPendingSwitchItem(null)}
          />
        )}

        {view === 'checkout' && cartRestaurant && cartItems.length > 0 && (
          <CheckoutView
            restaurant={cartRestaurant}
            cartItems={cartItems}
            evaluatedVouchers={evaluatedVouchers}
            selectedFoodVoucherId={selectedFoodVoucherId}
            selectedShippingVoucherId={selectedShippingVoucherId}
            useCoins={useCoins}
            selectedPaymentMethodId={selectedPaymentMethodId}
            totals={totals}
            bestCombination={bestCombination}
            isOptimalActive={isOptimalActive}
            pendingConflict={pendingConflict}
            savingsPulseKey={savingsPulseKey}
            isDarkMode={isDarkMode}
            onToggleDarkMode={handleToggleDarkMode}
            onBack={() => {
              setActiveRestaurantId(cartRestaurant.id);
              setView('restaurant');
            }}
            onAddMoreMenu={() => {
              setActiveRestaurantId(cartRestaurant.id);
              setView('restaurant');
            }}
            onUpdateQty={handleUpdateQty}
            onApplyBestCombination={handleApplyBestCombination}
            onRequestSelectVoucher={handleRequestSelectVoucher}
            onRequestToggleCoins={handleRequestToggleCoins}
            onSelectPaymentMethod={handleSelectPaymentMethod}
            onResolveConflict={handleResolveConflict}
            onCancelConflict={() => setPendingConflict(null)}
            onPlaceOrder={handlePlaceOrder}
          />
        )}

        <OrderConfirmationModal
          orderSummary={orderSummary}
          onResetSimulation={handleResetSimulation}
        />
      </div>
    </div>
  );
}
