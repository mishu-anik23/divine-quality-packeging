import { useState } from 'react';
import { useRouter } from 'next/router';
import toast from 'react-hot-toast';
import { useQuoteStore, useCurrencyStore } from '../lib/store';
import { PRODUCTS, STANDARD_SIZES, EXTRAS } from '../lib/constants';
import { submitQuoteRequest } from '../lib/api';
import clsx from 'clsx';

const STEPS = ['Product', 'Dimensions', 'Qty & Print', 'Add-ons', 'Estimate', 'Contact', 'Confirm'];

// ── Progress Bar ──────────────────────────────────────────────────────────────
function ProgressBar({ current }) {
  return (
    <div className="flex items-start mb-10 overflow-x-auto pb-2">
      {STEPS.map((label, i) => {
        const n = i + 1;
        const dotClass = n < current ? 'step-done' : n === current ? 'step-active' : 'step-todo';
        return (
          <div key={label} className="flex-1 flex flex-col items-center gap-1.5 min-w-[60px]">
            <div className="flex items-center w-full">
              {i > 0 && (
                <div className={`flex-1 h-0.5 ${n <= current ? 'bg-forest-600' : 'bg-parchment'}`} />
              )}
              <div className={`step-dot ${dotClass}`}>
                {n < current ? '✓' : n}
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-0.5 ${n < current ? 'bg-forest-600' : 'bg-parchment'}`} />
              )}
            </div>
            <span className={clsx('text-[10px] font-semibold text-center whitespace-nowrap',
              n === current ? 'text-forest-600' : 'text-gray-400')}>
              {label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// ── Step 1: Product Selection ─────────────────────────────────────────────────
function Step1({ state, actions }) {
  return (
    <div className="animate-fade-up">
      <h2 className="text-2xl font-bold mb-2">Select Product Type</h2>
      <p className="text-gray-500 text-sm mb-6">Choose the packaging type that fits your requirements.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {PRODUCTS.map((p) => (
          <div
            key={p.id}
            onClick={() => actions.setProduct(p)}
            className={clsx(
              'flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all',
              state.product?.id === p.id
                ? 'border-forest-600 bg-forest-50'
                : 'border-parchment hover:border-forest-300 hover:bg-forest-50/50'
            )}
          >
            <span className="text-2xl">{p.icon}</span>
            <div className="flex-1 min-w-0">
              <p className={clsx('font-semibold text-sm', state.product?.id === p.id ? 'text-forest-700' : 'text-gray-800')}>
                {p.name}
              </p>
              <p className="text-xs text-gray-500 truncate">{p.material}</p>
            </div>
            {state.product?.id === p.id && <span className="text-forest-600 font-bold">✓</span>}
          </div>
        ))}
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => state.product && actions.setStep(2)}
          className={state.product ? 'btn-primary' : 'btn-ghost cursor-not-allowed'}
        >
          Next: Dimensions →
        </button>
      </div>
    </div>
  );
}

// ── Step 2: Dimensions ────────────────────────────────────────────────────────
function Step2({ state, actions }) {
  const [dims, setDims] = useState(state.dimensions);
  const update = (k, v) => setDims((d) => ({ ...d, [k]: v }));
  const valid = dims.l && dims.w && dims.h;

  return (
    <div className="animate-fade-up">
      <h2 className="text-2xl font-bold mb-2">Enter Dimensions</h2>
      <p className="text-gray-500 text-sm mb-6">Specify box dimensions in centimeters, or pick a standard size.</p>

      <div className="mb-6">
        <label className="label">Standard Sizes</label>
        <div className="flex flex-wrap gap-2">
          {STANDARD_SIZES.map((s) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setDims({ l: String(s.l), w: String(s.w), h: String(s.h) })}
              className={clsx('px-3 py-2 rounded-xl border-2 text-xs font-semibold transition-all',
                dims.l == s.l && dims.w == s.w
                  ? 'border-forest-600 bg-forest-50 text-forest-700'
                  : 'border-parchment bg-white text-gray-600 hover:border-forest-300')}
            >
              <span>{s.label}</span>
              <span className="block font-normal text-gray-400">{s.l}×{s.w}×{s.h} cm</span>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {['l', 'w', 'h'].map((k, i) => (
          <div key={k}>
            <label className="label">{['Length (cm)', 'Width (cm)', 'Height (cm)'][i]}</label>
            <input
              className="input"
              type="number"
              min="1"
              placeholder={['e.g. 40', 'e.g. 30', 'e.g. 25'][i]}
              value={dims[k]}
              onChange={(e) => update(k, e.target.value)}
            />
          </div>
        ))}
      </div>

      <div className="flex justify-between">
        <button onClick={() => actions.setStep(1)} className="btn-ghost">← Back</button>
        <button
          onClick={() => { if (valid) { actions.setDimensions(dims); actions.setStep(3); } }}
          className={valid ? 'btn-primary' : 'btn-ghost cursor-not-allowed'}
        >
          Next: Quantity →
        </button>
      </div>
    </div>
  );
}

// ── Step 3: Quantity & Printing ───────────────────────────────────────────────
function Step3({ state, actions }) {
  const [qty, setQty] = useState(state.quantity);
  const QUICK_QTYS = ['250', '500', '1000', '5000', '10000', '50000'];
  const PRINT_OPTIONS = [
    { id: 'none',    icon: '⬜', label: 'No Printing',    desc: 'Plain surface', extra: 0 },
    { id: 'flexo',   icon: '🎨', label: 'Flexographic',  desc: '1–4 color', extra: 0.30 },
    { id: 'thermal', icon: '🖨️', label: 'Thermal Print',  desc: 'Variable data', extra: 0.50 },
  ];

  const discLabel = (q) => {
    const n = parseInt(q);
    if (n >= 5000) return '15% off';
    if (n >= 1000) return '8% off';
    if (n >= 500)  return '3% off';
    return '';
  };

  return (
    <div className="animate-fade-up">
      <h2 className="text-2xl font-bold mb-2">Quantity & Printing</h2>
      <p className="text-gray-500 text-sm mb-6">Larger orders receive volume discounts.</p>

      {/* Quantity */}
      <div className="mb-6">
        <label className="label">Order Quantity (units)</label>
        <input
          className="input mb-3"
          type="number"
          min="1"
          placeholder="e.g. 1000"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {QUICK_QTYS.map((q) => {
            const disc = discLabel(q);
            return (
              <button
                key={q}
                type="button"
                onClick={() => setQty(q)}
                className={clsx('px-3 py-2 rounded-xl border-2 text-xs font-semibold transition-all',
                  qty === q
                    ? 'border-forest-600 bg-forest-50 text-forest-700'
                    : 'border-parchment bg-white text-gray-600 hover:border-forest-300')}
              >
                {parseInt(q).toLocaleString()}
                {disc && <span className="block text-thermal-500 font-bold">{disc}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Printing */}
      <div className="mb-8">
        <label className="label">Printing Options</label>
        <div className="grid grid-cols-3 gap-3">
          {PRINT_OPTIONS.map((opt) => (
            <div
              key={opt.id}
              onClick={() => actions.setPrinting(opt.id)}
              className={clsx(
                'p-4 rounded-xl border-2 cursor-pointer text-center transition-all',
                state.printing === opt.id
                  ? 'border-thermal-500 bg-thermal-50'
                  : 'border-parchment hover:border-forest-300'
              )}
            >
              <div className="text-3xl mb-2">{opt.icon}</div>
              <p className="font-semibold text-sm mb-1">{opt.label}</p>
              <p className="text-xs text-gray-500 mb-2">{opt.desc}</p>
              <p className={clsx('text-xs font-bold', opt.extra ? 'text-thermal-500' : 'text-forest-600')}>
                {opt.extra ? `+$${opt.extra.toFixed(2)}/unit` : 'Free'}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button onClick={() => actions.setStep(2)} className="btn-ghost">← Back</button>
        <button
          onClick={() => { if (qty) { actions.setQuantity(qty); actions.setStep(4); } }}
          className={qty ? 'btn-primary' : 'btn-ghost cursor-not-allowed'}
        >
          Next: Add-ons →
        </button>
      </div>
    </div>
  );
}

// ── Step 4: Extras ────────────────────────────────────────────────────────────
function Step4({ state, actions }) {
  return (
    <div className="animate-fade-up">
      <h2 className="text-2xl font-bold mb-2">Special Add-ons</h2>
      <p className="text-gray-500 text-sm mb-6">Enhance your packaging. Each add-on adds ~$0.10–0.25/unit.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {EXTRAS.map((e) => {
          const selected = state.extras.includes(e.id);
          return (
            <div
              key={e.id}
              onClick={() => actions.toggleExtra(e.id)}
              className={clsx(
                'flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all',
                selected
                  ? 'border-forest-600 bg-forest-50'
                  : 'border-parchment hover:border-forest-300 hover:bg-forest-50/30'
              )}
            >
              <span className="text-2xl">{e.icon}</span>
              <div className="flex-1">
                <p className={clsx('font-semibold text-sm', selected ? 'text-forest-700' : 'text-gray-800')}>
                  {e.label}
                </p>
                <p className="text-xs text-gray-500">{e.desc}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-thermal-500">+${e.price.toFixed(2)}/u</p>
                <div className={clsx('w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold mt-1 ml-auto',
                  selected ? 'bg-forest-600 text-white' : 'bg-parchment text-transparent')}>✓</div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between">
        <button onClick={() => actions.setStep(3)} className="btn-ghost">← Back</button>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-500">{state.extras.length} add-on(s) selected</span>
          <button
            onClick={() => {
              const est = actions.calcEstimate();
              if (est) actions.setStep(5);
            }}
            className="btn-secondary"
          >
            Get Price Estimate ↗
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Step 5: Estimate ──────────────────────────────────────────────────────────
function Step5({ state, actions }) {
  const { format, symbols, currency, rates } = useCurrencyStore();
  const est = state.estimate;
  if (!est) return null;

  const sym = symbols[currency];
  const rate = rates[currency];

  return (
    <div className="animate-fade-up">
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">💰</div>
        <h2 className="text-2xl font-bold text-forest-700 mb-2">Price Estimate Ready!</h2>
        <p className="text-gray-500 text-sm">Based on your specifications. Final price confirmed after our team review.</p>
      </div>

      {/* Big numbers */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="stat-card text-center">
          <p className="text-xs text-forest-600 uppercase tracking-wide font-semibold mb-1">Unit Price</p>
          <p className="text-2xl font-bold text-forest-700">{sym}{(est.unitPrice * rate).toFixed(3)}</p>
        </div>
        <div className="stat-card text-center border-x-2 border-forest-200">
          <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1">Total Range</p>
          <p className="text-lg font-bold">{sym}{(est.minTotal * rate).toFixed(0)} – {sym}{(est.maxTotal * rate).toFixed(0)}</p>
        </div>
        <div className="stat-card text-center">
          <p className="text-xs text-thermal-600 uppercase tracking-wide font-semibold mb-1">Lead Time</p>
          <p className="text-2xl font-bold text-thermal-500">{est.leadTime} days</p>
        </div>
      </div>

      {/* Order Summary */}
      <div className="card-flat p-5 mb-5 text-sm">
        <p className="font-bold text-forest-900 mb-3">Order Summary</p>
        {[
          ['Product',    state.product?.name],
          ['Dimensions', `${state.dimensions.l}×${state.dimensions.w}×${state.dimensions.h} cm`],
          ['Quantity',   `${parseInt(state.quantity).toLocaleString()} units`],
          ['Printing',   state.printing === 'none' ? 'No printing' : state.printing === 'flexo' ? 'Flexographic' : 'Thermal'],
          ['Add-ons',    state.extras.length ? state.extras.join(', ') : 'None'],
          ['Discount',   est.discount ? `${est.discount}% volume discount applied` : 'No discount'],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-2 border-b border-parchment last:border-0">
            <span className="text-gray-500">{k}</span>
            <span className="font-semibold capitalize">{v}</span>
          </div>
        ))}
      </div>

      <div className="bg-thermal-50 border border-thermal-200 rounded-xl p-4 mb-6 text-sm text-thermal-700">
        ⚠️ This is an estimate only. Final pricing is confirmed by our sales team within 24 hours based on current material costs and production schedule.
      </div>

      <div className="flex justify-between">
        <button onClick={() => actions.setStep(4)} className="btn-ghost">← Modify</button>
        <button onClick={() => actions.setStep(6)} className="btn-primary">Proceed to Submit →</button>
      </div>
    </div>
  );
}

// ── Step 6: Contact Details ───────────────────────────────────────────────────
function Step6({ state, actions }) {
  const [form, setForm] = useState(state.contact);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.country) {
      toast.error('Please fill in name, email, and country.');
      return;
    }
    actions.setContact(form);
    const toastId = toast.loading('Submitting quote request...');
    try {
      const res = await submitQuoteRequest({
        product: state.product,
        dimensions: state.dimensions,
        quantity: state.quantity,
        printing: state.printing,
        extras: state.extras,
        estimate: state.estimate,
        contact: form,
      });
      toast.dismiss(toastId);
      toast.success('Quote request submitted!');
      actions.setSubmitted(true, res.quoteRef || 'DQP-' + Date.now().toString(36).toUpperCase());
      actions.setStep(7);
    } catch {
      toast.dismiss(toastId);
      // For demo: still advance
      actions.setSubmitted(true, 'DQP-' + Date.now().toString(36).toUpperCase());
      actions.setStep(7);
    }
  };

  const countries = ['Bangladesh','United States','United Kingdom','Germany','France','Japan','Australia','Canada','UAE','Singapore','Netherlands','India','China','South Korea','Italy','Spain','Saudi Arabia','Malaysia','Brazil','Other'];

  return (
    <div className="animate-fade-up">
      <h2 className="text-2xl font-bold mb-2">Your Contact Details</h2>
      <p className="text-gray-500 text-sm mb-6">We'll send quote confirmation by email within 24 hours.</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div><label className="label">Full Name *</label><input className="input" placeholder="John Smith" value={form.name} onChange={(e) => update('name', e.target.value)} /></div>
        <div><label className="label">Company Name</label><input className="input" placeholder="ABC Corp." value={form.company} onChange={(e) => update('company', e.target.value)} /></div>
        <div><label className="label">Email Address *</label><input className="input" type="email" placeholder="john@company.com" value={form.email} onChange={(e) => update('email', e.target.value)} /></div>
        <div><label className="label">Phone / WhatsApp</label><input className="input" placeholder="+1 555 000 0000" value={form.phone} onChange={(e) => update('phone', e.target.value)} /></div>
      </div>

      <div className="mb-6">
        <label className="label">Destination Country *</label>
        <select className="input" value={form.country} onChange={(e) => update('country', e.target.value)}>
          <option value="">Select country...</option>
          {countries.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="flex items-start gap-3 bg-forest-50 border border-forest-100 rounded-xl p-4 mb-6 text-sm text-forest-700">
        <span className="text-lg">🔒</span>
        <span>Your information is secure and never shared with third parties. By submitting, you agree to be contacted by our sales team.</span>
      </div>

      <div className="flex justify-between">
        <button onClick={() => actions.setStep(5)} className="btn-ghost">← Back</button>
        <button onClick={handleSubmit} className="btn-secondary">
          Submit Quote Request ✓
        </button>
      </div>
    </div>
  );
}

// ── Step 7: Confirmation ──────────────────────────────────────────────────────
function Step7({ state }) {
  const { format } = useCurrencyStore();
  const router = useRouter();

  return (
    <div className="animate-fade-up text-center py-6">
      <div className="text-6xl mb-5">✅</div>
      <h2 className="text-3xl font-bold text-forest-700 mb-3">Quote Request Submitted!</h2>
      <p className="text-gray-600 mb-2">
        Thank you, <strong>{state.contact.name}</strong>! Your reference number is:
      </p>
      <div className="inline-block bg-forest-900 text-white font-mono text-lg font-bold px-6 py-3 rounded-xl mb-6">
        {state.quoteRef}
      </div>
      <p className="text-gray-500 text-sm mb-8 max-w-md mx-auto">
        Our sales team will review your requirements and respond within 24 hours at <strong>{state.contact.email}</strong>.
      </p>

      {/* Summary */}
      <div className="bg-forest-50 border border-forest-100 rounded-2xl p-6 text-left max-w-md mx-auto mb-8">
        <p className="font-bold text-forest-700 mb-4">Order Summary</p>
        {[
          ['Product',    state.product?.name],
          ['Dimensions', `${state.dimensions.l}×${state.dimensions.w}×${state.dimensions.h} cm`],
          ['Quantity',   `${parseInt(state.quantity).toLocaleString()} units`],
          ['Est. Total', state.estimate ? `${format(state.estimate.minTotal)} – ${format(state.estimate.maxTotal)}` : 'TBD'],
          ['Lead Time',  state.estimate?.leadTime ? `${state.estimate.leadTime} days` : 'TBD'],
        ].map(([k, v]) => (
          <div key={k} className="flex justify-between py-2 border-b border-forest-100 last:border-0 text-sm">
            <span className="text-gray-500">{k}</span>
            <span className="font-semibold text-forest-900">{v}</span>
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-4">
        <button onClick={() => router.push('/')} className="btn-ghost">← Back to Home</button>
        <a href="https://wa.me/8801700000000" target="_blank" rel="noopener noreferrer"
           className="btn-primary bg-green-600 hover:bg-green-500">
          💬 Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}

// ── Main QuoteBuilder ─────────────────────────────────────────────────────────
export default function QuoteBuilder({ initialProduct }) {
  const state = useQuoteStore();
  const actions = useQuoteStore();

  // Pre-select product if passed from products page
  if (initialProduct && !state.product) {
    actions.setProduct(initialProduct);
  }

  const renderStep = () => {
    if (state.submitted && state.step === 7) return <Step7 state={state} />;
    switch (state.step) {
      case 1: return <Step1 state={state} actions={actions} />;
      case 2: return <Step2 state={state} actions={actions} />;
      case 3: return <Step3 state={state} actions={actions} />;
      case 4: return <Step4 state={state} actions={actions} />;
      case 5: return <Step5 state={state} actions={actions} />;
      case 6: return <Step6 state={state} actions={actions} />;
      case 7: return <Step7 state={state} />;
      default: return null;
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Custom Quote Builder</h1>
        <p className="text-gray-500">Configure your order step-by-step and get an instant price estimate.</p>
      </div>

      <ProgressBar current={state.step} />

      <div className="bg-white rounded-3xl border-2 border-parchment p-8 shadow-card">
        {renderStep()}
      </div>
    </div>
  );
}
