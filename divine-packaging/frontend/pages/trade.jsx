import { useState } from 'react';
import Layout from '../components/Layout';
import { SHIPPING_COUNTRIES, HS_CODES, TRADE_DOCS } from '../lib/constants';
import { useCurrencyStore } from '../lib/store';
import clsx from 'clsx';

const EXCHANGE_RATES = [
  { pair: 'USD → BDT', rate: '1 USD = 110.00 BDT' },
  { pair: 'USD → EUR', rate: '1 USD = 0.92 EUR'   },
  { pair: 'USD → GBP', rate: '1 USD = 0.79 GBP'   },
  { pair: 'USD → JPY', rate: '1 USD = 149.50 JPY'  },
  { pair: 'USD → AED', rate: '1 USD = 3.67 AED'    },
  { pair: 'USD → SGD', rate: '1 USD = 1.34 SGD'    },
];

export default function TradePage() {
  const { format, symbols, currency, rates } = useCurrencyStore();
  const sym = symbols[currency];
  const rate = rates[currency] || 1;

  const [mode, setMode]         = useState('export');
  const [country, setCountry]   = useState(SHIPPING_COUNTRIES[0]);
  const [weight, setWeight]     = useState(100);
  const [cartons, setCartons]   = useState(10);

  const freight = parseFloat(((country.ratePerKg * weight) * rate).toFixed(2));
  const dutyPct = country.dutyRate;

  return (
    <Layout title="Import/Export Hub" description="International trade tools: shipping estimates, duties, exchange rates, and export documentation.">

      {/* Hero */}
      <section className="bg-hero-gradient text-white py-14 relative overflow-hidden">
        <div className="bg-corrugated absolute inset-0 opacity-30 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <span className="badge badge-orange mb-4">🌍 Cross-Border Trade</span>
          <h1 className="text-5xl font-bold mb-3">Import / Export Hub</h1>
          <p className="text-white/75 text-lg max-w-xl">
            Complete international trade toolkit for global buyers and importers of Bangladeshi packaging.
          </p>
          {/* Mode Toggle */}
          <div className="flex mt-6 rounded-xl overflow-hidden border-2 border-forest-400 w-fit">
            <button
              onClick={() => setMode('export')}
              className={clsx('px-6 py-2.5 text-sm font-bold transition-all',
                mode === 'export' ? 'bg-forest-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20')}
            >
              🚀 Export from BD
            </button>
            <button
              onClick={() => setMode('import')}
              className={clsx('px-6 py-2.5 text-sm font-bold transition-all',
                mode === 'import' ? 'bg-forest-600 text-white' : 'bg-white/10 text-white/70 hover:bg-white/20')}
            >
              📥 Import to BD
            </button>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">

          {/* Freight Estimator */}
          <div className="card-flat p-7">
            <h3 className="font-bold text-xl mb-5 flex items-center gap-2">
              🚢 Freight Estimator
              <span className="badge badge-gray text-[10px]">From Dhaka</span>
            </h3>

            <div className="mb-5">
              <label className="label">{mode === 'export' ? 'Destination Country' : 'Origin Country'}</label>
              <select
                className="input"
                value={country.name}
                onChange={(e) => setCountry(SHIPPING_COUNTRIES.find((c) => c.name === e.target.value))}
              >
                {SHIPPING_COUNTRIES.map((c) => (
                  <option key={c.code} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="mb-5">
              <div className="flex justify-between mb-2">
                <label className="label">Shipment Weight</label>
                <span className="text-sm font-bold text-forest-700">{weight.toLocaleString()} kg</span>
              </div>
              <input
                type="range" min="10" max="5000" step="10"
                value={weight}
                onChange={(e) => setWeight(parseInt(e.target.value))}
                className="w-full accent-forest-600"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1"><span>10 kg</span><span>5,000 kg</span></div>
            </div>

            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <label className="label">Number of Cartons</label>
                <span className="text-sm font-bold text-forest-700">{cartons} ctns</span>
              </div>
              <input
                type="range" min="1" max="500" step="1"
                value={cartons}
                onChange={(e) => setCartons(parseInt(e.target.value))}
                className="w-full accent-forest-600"
              />
            </div>

            {/* Estimate Result */}
            <div className="bg-forest-50 rounded-2xl p-5 border border-forest-100">
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Est. Freight</p>
                  <p className="text-2xl font-bold text-forest-700">{sym}{freight.toLocaleString()}</p>
                </div>
                <div className="border-x border-forest-200">
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 px-3">Import Duty</p>
                  <p className="text-2xl font-bold text-thermal-500 px-3">~{dutyPct}%</p>
                </div>
                <div>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Transit</p>
                  <p className="text-2xl font-bold text-gray-700">{country.transitDays} d</p>
                </div>
              </div>
              <p className="text-xs text-gray-400 mt-3 border-t border-forest-100 pt-3">
                * Estimates only. Actual costs vary by carrier, Incoterms, and routing.
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-6">
            {/* Exchange Rates */}
            <div className="card-flat p-6">
              <h3 className="font-bold text-lg mb-4">💱 Exchange Rates (Base: USD)</h3>
              <div className="space-y-2">
                {EXCHANGE_RATES.map((r) => (
                  <div key={r.pair} className="flex justify-between items-center px-4 py-2.5 bg-cream rounded-xl">
                    <span className="font-semibold text-sm">{r.pair}</span>
                    <span className="font-bold text-forest-700 text-sm">{r.rate}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-3">Rates are indicative. Contact us for actual invoice currency options.</p>
            </div>

            {/* Compliance */}
            <div className="bg-forest-900 rounded-2xl p-6 text-white flex-1">
              <h3 className="font-bold text-lg mb-4">📋 Trade Compliance</h3>
              <div className="space-y-3">
                {HS_CODES.map((h) => (
                  <div key={h.code} className="flex justify-between items-start py-2.5 border-b border-white/10 last:border-0 gap-4">
                    <p className="text-xs text-white/50 text-sm leading-tight flex-1">{h.description}</p>
                    <span className="bg-forest-600 text-white px-3 py-1 rounded-full text-xs font-bold flex-shrink-0 font-mono">
                      {h.code}
                    </span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-2.5">
                  <span className="text-white/50 text-sm">Bangladesh EPB Status</span>
                  <span className="bg-forest-600 text-white px-3 py-1 rounded-full text-xs font-bold">Registered ✓</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Export Documentation */}
        <div className="card-flat p-7 mb-8">
          <h3 className="font-bold text-xl mb-2">📄 Export Documentation Support</h3>
          <p className="text-gray-500 text-sm mb-6">All documents are prepared by our trade compliance team and included with your shipment.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TRADE_DOCS.map((doc) => (
              <div
                key={doc.id}
                className={clsx('p-5 rounded-2xl border-2 text-center transition-all',
                  doc.available
                    ? 'border-forest-100 bg-forest-50 hover:border-forest-400 hover:shadow-card cursor-pointer'
                    : 'border-parchment bg-cream opacity-60')}
              >
                <div className="text-3xl mb-3">{doc.icon}</div>
                <p className="font-bold text-sm mb-2 text-forest-900">{doc.title}</p>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">{doc.desc}</p>
                {doc.available ? (
                  <button className="btn-primary btn-xs w-full justify-center">Preview PDF</button>
                ) : (
                  <span className="text-xs text-gray-400 italic">On request only</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Incoterms Guide */}
        <div className="card-flat p-7 mb-8">
          <h3 className="font-bold text-xl mb-5">⚖️ Incoterms We Support</h3>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Incoterm</th>
                  <th>Full Name</th>
                  <th>Risk Transfers At</th>
                  <th>Freight Paid By</th>
                  <th>Recommended For</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['EXW', 'Ex Works', 'Factory in Dhaka', 'Buyer', 'Experienced importers'],
                  ['FOB', 'Free On Board', 'On vessel at Chittagong', 'Buyer (after loading)', 'Most international orders'],
                  ['CIF', 'Cost, Insurance & Freight', 'Destination port', 'Seller (us)', 'New buyers, small orders'],
                  ['DAP', 'Delivered At Place', 'Named destination', 'Seller (us)', 'Door-to-door orders'],
                  ['DDP', 'Delivered Duty Paid', 'Buyer premises', 'Seller (all incl.)', 'Fully managed delivery'],
                ].map(([code, name, risk, freight, rec]) => (
                  <tr key={code}>
                    <td><span className="font-mono font-bold text-forest-700">{code}</span></td>
                    <td>{name}</td>
                    <td className="text-gray-600">{risk}</td>
                    <td className="text-gray-600">{freight}</td>
                    <td><span className="text-xs text-thermal-600 font-semibold">{rec}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-flat p-7">
            <h3 className="font-bold text-xl mb-5">💳 Payment Methods</h3>
            <div className="space-y-3">
              {[
                { icon: '🏦', method: 'Bank Transfer (T/T)', detail: 'USD, EUR, GBP — 30% deposit, 70% before shipment' },
                { icon: '📱', method: 'bKash / Nagad',       detail: 'Domestic BDT orders only' },
                { icon: '💳', method: 'Letter of Credit (L/C)', detail: 'For orders above $10,000 USD' },
                { icon: '📧', method: 'PayPal / Wise',        detail: 'Available for orders under $5,000 USD' },
              ].map(({ icon, method, detail }) => (
                <div key={method} className="flex items-start gap-3 p-3 rounded-xl bg-cream">
                  <span className="text-2xl">{icon}</span>
                  <div>
                    <p className="font-semibold text-sm">{method}</p>
                    <p className="text-xs text-gray-500">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-thermal-500 rounded-2xl p-7 text-white">
            <h3 className="font-bold text-xl mb-4">🤝 Trade Finance Support</h3>
            <p className="text-white/85 text-sm leading-relaxed mb-6">
              We work with Bangladesh Export Promotion Bureau and multiple freight forwarders to offer flexible trade terms and comprehensive documentation for customs clearance worldwide.
            </p>
            <ul className="space-y-2 text-sm mb-6">
              {['EPB Export Registration available','ISF filing support (US customs)','MRN document generation (EU)','ATA Carnet for samples','Customs bond assistance'].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="text-thermal-100">✓</span> {item}
                </li>
              ))}
            </ul>
            <a href="/contact" className="inline-flex items-center gap-2 bg-white text-thermal-600 font-bold px-6 py-3 rounded-xl hover:bg-white/90 transition-colors">
              Talk to Trade Team →
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}
