import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// ── Currency store ───────────────────────────────────────────────────────────
export const useCurrencyStore = create(
  persist(
    (set, get) => ({
      currency: 'USD',
      rates: { USD: 1, BDT: 110, EUR: 0.92, GBP: 0.79 },
      symbols: { USD: '$', BDT: '৳', EUR: '€', GBP: '£' },
      setCurrency: (c) => set({ currency: c }),
      setRates: (r) => set({ rates: r }),
      convert: (usd) => {
        const { currency, rates } = get();
        return (usd * (rates[currency] || 1)).toFixed(2);
      },
      format: (usd) => {
        const { currency, rates, symbols } = get();
        const val = (usd * (rates[currency] || 1)).toFixed(2);
        return `${symbols[currency]}${Number(val).toLocaleString()}`;
      },
    }),
    { name: 'dqp-currency' }
  )
);

// ── Quote builder store ──────────────────────────────────────────────────────
export const useQuoteStore = create((set, get) => ({
  step: 1,
  product: null,          // selected product object
  dimensions: { l: '', w: '', h: '' },
  quantity: '',
  printing: 'none',       // 'none' | 'flexo' | 'thermal'
  extras: [],             // ['lam', 'die', 'hdl', 'perf', 'moist', 'ins']
  artworkUrl: '',
  contact: { name: '', company: '', email: '', phone: '', country: '' },
  estimate: null,         // { unitPrice, minTotal, maxTotal, leadTime }
  submitted: false,
  quoteRef: null,

  setStep: (s) => set({ step: s }),
  setProduct: (p) => set({ product: p }),
  setDimensions: (d) => set({ dimensions: d }),
  setQuantity: (q) => set({ quantity: q }),
  setPrinting: (p) => set({ printing: p }),
  toggleExtra: (e) =>
    set((state) => ({
      extras: state.extras.includes(e)
        ? state.extras.filter((x) => x !== e)
        : [...state.extras, e],
    })),
  setArtworkUrl: (u) => set({ artworkUrl: u }),
  setContact: (c) => set((s) => ({ contact: { ...s.contact, ...c } })),
  setEstimate: (e) => set({ estimate: e }),
  setSubmitted: (b, ref) => set({ submitted: b, quoteRef: ref }),

  reset: () =>
    set({
      step: 1, product: null, dimensions: { l: '', w: '', h: '' },
      quantity: '', printing: 'none', extras: [], artworkUrl: '',
      contact: { name: '', company: '', email: '', phone: '', country: '' },
      estimate: null, submitted: false, quoteRef: null,
    }),

  calcEstimate: () => {
    const { product, quantity, printing, extras } = get();
    if (!product || !quantity) return null;
    const qty = parseInt(quantity) || 0;
    const base = product.basePricePerUnit;
    const printExtra = printing === 'flexo' ? 0.30 : printing === 'thermal' ? 0.50 : 0;
    const extrasTotal = extras.length * 0.15;
    const discount = qty >= 5000 ? 0.15 : qty >= 1000 ? 0.08 : qty >= 500 ? 0.03 : 0;
    const unitPrice = (base + printExtra + extrasTotal) * (1 - discount);
    const total = unitPrice * qty;
    const lead = qty >= 10000 ? '14–18' : qty >= 5000 ? '10–14' : qty >= 1000 ? '7–10' : '5–7';
    const est = {
      unitPrice: parseFloat(unitPrice.toFixed(4)),
      minTotal: parseFloat((total * 0.9).toFixed(2)),
      maxTotal: parseFloat((total * 1.1).toFixed(2)),
      leadTime: lead,
      discount: Math.round(discount * 100),
    };
    set({ estimate: est });
    return est;
  },
}));

// ── Trade mode store ─────────────────────────────────────────────────────────
export const useTradeStore = create((set) => ({
  mode: 'export',   // 'export' | 'import'
  setMode: (m) => set({ mode: m }),
}));

// ── Cart store (future deposit payments) ────────────────────────────────────
export const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((s) => ({ items: [...s.items, item] })),
  removeItem: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
  clear: () => set({ items: [] }),
}));
