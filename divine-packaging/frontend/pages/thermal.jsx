import { useState } from 'react';
import Link from 'next/link';
import Layout from '../components/Layout';
import clsx from 'clsx';

const SUBSTRATES = [
  { name: 'B-Flute Corrugated',     direct: true,  transfer: true,  maxDpi: '300 DPI', durability: '3–6 months' },
  { name: 'C-Flute Corrugated',     direct: true,  transfer: true,  maxDpi: '300 DPI', durability: '3–6 months' },
  { name: 'E-Flute Micro-Corrugated', direct: true, transfer: true, maxDpi: '600 DPI', durability: '6–12 months' },
  { name: 'Kraft Paper Liner',       direct: true,  transfer: true,  maxDpi: '600 DPI', durability: '12+ months' },
  { name: 'Coated White Liner',      direct: true,  transfer: true,  maxDpi: '600 DPI', durability: '12+ months' },
  { name: 'Recycled Brown Liner',    direct: false, transfer: true,  maxDpi: '200 DPI', durability: '2–3 months' },
];

const USECASES = [
  { icon: '📦', title: 'Shipping Labels',     desc: 'High-density variable data, addresses, barcodes directly on corrugated boxes.' },
  { icon: '🏪', title: 'Retail Branding',     desc: 'Full brand identity, product details, and compliance info on retail packaging.' },
  { icon: '🍎', title: 'Food Packaging',      desc: 'FDA-safe inks for food-grade trays and boxes with nutritional data.' },
  { icon: '🔧', title: 'Industrial Marking',  desc: 'Part numbers, QR codes, and routing info for manufacturing and logistics.' },
  { icon: '📱', title: 'QR / NFC Labels',     desc: 'Track-and-trace, authentication, and customer engagement QR codes.' },
  { icon: '🌿', title: 'Eco-Compliance',      desc: 'Recycling marks, FSC logos, and carbon footprint data — in-line printing.' },
];

export default function ThermalPage() {
  const [tab, setTab] = useState('direct');

  return (
    <Layout title="Thermal Printing" description="Industrial direct and transfer thermal printing on corrugated surfaces. Variable data, barcodes, full branding.">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-forest-900 via-amber-900 to-thermal-700 text-white py-20">
        <div className="bg-corrugated absolute inset-0 opacity-30 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <div className="max-w-2xl">
            <span className="badge badge-orange mb-5">Thermal Printing Division</span>
            <h1 className="text-5xl font-bold leading-tight mb-5">
              Industrial Thermal Printing<br />
              <span className="text-thermal-300">on Corrugated</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8">
              Direct and transfer thermal printing technology applied to corrugated surfaces. Variable data, barcodes, QR codes, and full brand printing — all in one production run.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/quote?type=thermal" className="btn-secondary text-base px-8 py-4">
                Request Thermal Quote →
              </Link>
              <a href="#substrates" className="btn-outline-white text-base px-8 py-4">
                View Substrate Guide ↓
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12">

        {/* Technology Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">

          {/* Direct Thermal */}
          <div className={clsx('rounded-2xl p-7 border-2 cursor-pointer transition-all',
            tab === 'direct' ? 'border-forest-600 bg-forest-50' : 'border-parchment bg-white hover:border-forest-300')}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-4xl mb-2">⚡</div>
                <h2 className="text-2xl font-bold text-forest-900">Direct Thermal</h2>
              </div>
              <span className="badge badge-green">No Ink</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Heat-sensitive paper activates colour when the printhead applies heat. No ink cartridge or ribbon required. Ideal for short-term labelling, shipping boxes, and high-speed production lines.
            </p>

            <div className="mb-5">
              <p className="text-xs font-bold text-forest-600 uppercase tracking-wider mb-3">Advantages</p>
              <div className="space-y-2">
                {['No ink cartridge required — lower operating cost','Extremely fast print speed (up to 400 mm/s)','Best for shipping labels & expiry dating','Minimal maintenance and downtime'].map((a) => (
                  <div key={a} className="flex items-start gap-2 text-sm"><span className="text-forest-600 mt-0.5">✓</span>{a}</div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Limitations</p>
              <div className="space-y-2">
                {['Sensitive to heat, light, and friction','Not recommended for long-term archival use','Limited substrate compatibility (smooth surfaces only)'].map((l) => (
                  <div key={l} className="flex items-start gap-2 text-sm text-gray-500"><span className="mt-0.5">—</span>{l}</div>
                ))}
              </div>
            </div>
          </div>

          {/* Thermal Transfer */}
          <div className={clsx('rounded-2xl p-7 border-2 cursor-pointer transition-all',
            tab === 'transfer' ? 'border-thermal-500 bg-thermal-50' : 'border-parchment bg-white hover:border-thermal-300')}>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-4xl mb-2">🔄</div>
                <h2 className="text-2xl font-bold text-forest-900">Thermal Transfer</h2>
              </div>
              <span className="badge badge-orange">Most Durable</span>
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">
              Ink ribbon melts onto the substrate under heat, producing highly durable, high-contrast prints on almost any corrugated surface. Weather and moisture resistant with print lives of 12+ months.
            </p>

            <div className="mb-5">
              <p className="text-xs font-bold text-thermal-600 uppercase tracking-wider mb-3">Advantages</p>
              <div className="space-y-2">
                {['Prints last 12+ months — UV and moisture resistant','Works on rough corrugated & kraft surfaces','High resolution up to 600 DPI','Wide colour range with wax, wax-resin & resin ribbons'].map((a) => (
                  <div key={a} className="flex items-start gap-2 text-sm"><span className="text-thermal-500 mt-0.5">✓</span>{a}</div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Limitations</p>
              <div className="space-y-2">
                {['Ink ribbon requires periodic replacement','Slightly higher unit cost than direct thermal'].map((l) => (
                  <div key={l} className="flex items-start gap-2 text-sm text-gray-500"><span className="mt-0.5">—</span>{l}</div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Substrate Table */}
        <div className="card-flat p-7 mb-12" id="substrates">
          <h3 className="font-bold text-2xl mb-2">Substrate Compatibility Guide</h3>
          <p className="text-gray-500 text-sm mb-6">Reference for choosing the right printing method based on your corrugated material.</p>
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Substrate</th>
                  <th>Direct Thermal</th>
                  <th>Thermal Transfer</th>
                  <th>Max DPI</th>
                  <th>Print Durability</th>
                </tr>
              </thead>
              <tbody>
                {SUBSTRATES.map((s) => (
                  <tr key={s.name}>
                    <td className="font-semibold">{s.name}</td>
                    <td>
                      {s.direct
                        ? <span className="text-forest-600 font-bold">✓ Supported</span>
                        : <span className="text-red-500 font-bold">✗ Not recommended</span>}
                    </td>
                    <td>
                      {s.transfer
                        ? <span className="text-forest-600 font-bold">✓✓ Ideal</span>
                        : <span className="text-gray-400">—</span>}
                    </td>
                    <td className="font-mono text-sm">{s.maxDpi}</td>
                    <td>
                      <span className={clsx('badge text-[10px]',
                        s.durability.includes('12') ? 'badge-green' : s.durability.includes('6') ? 'badge-orange' : 'badge-gray')}>
                        {s.durability}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Use Cases */}
        <div className="mb-12">
          <h3 className="font-bold text-2xl mb-2 text-center">Thermal Printing Applications</h3>
          <p className="text-gray-500 text-sm text-center mb-8">Industries and use cases served by our thermal printing division.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {USECASES.map((u) => (
              <div key={u.title} className="card p-5">
                <div className="text-3xl mb-3">{u.icon}</div>
                <h4 className="font-bold text-forest-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>{u.title}</h4>
                <p className="text-sm text-gray-600 leading-relaxed">{u.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Artwork Upload CTA */}
        <div className="bg-forest-700 rounded-3xl p-10 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4">Upload Your Artwork</h3>
              <p className="text-white/80 leading-relaxed mb-4 text-sm">
                Send us your design files and we'll provide substrate recommendations, a quality preview, and a detailed cost breakdown before production begins.
              </p>
              <ul className="space-y-2 text-sm text-white/70">
                {['Accepted formats: PDF, AI, EPS, PNG (300+ DPI)','We review and respond within 4 business hours','Free substrate suitability assessment included','Ink type and ribbon recommendations provided'].map((i) => (
                  <li key={i} className="flex items-start gap-2"><span className="text-forest-300">✓</span>{i}</li>
                ))}
              </ul>
            </div>

            <div>
              <div className="border-2 border-dashed border-white/30 rounded-2xl p-8 text-center mb-4 cursor-pointer hover:border-white/60 hover:bg-white/5 transition-all">
                <div className="text-5xl mb-3">⬆️</div>
                <p className="font-semibold text-white mb-1">Drop file or click to upload</p>
                <p className="text-xs text-white/50">PDF · AI · EPS · PNG (max 50 MB)</p>
              </div>
              <Link href="/quote" className="btn-secondary w-full justify-center text-center block">
                Get Quote with Artwork →
              </Link>
            </div>
          </div>
        </div>

        {/* Specs Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8">
          {[
            { val: '600 DPI', label: 'Maximum Resolution' },
            { val: '400 mm/s', label: 'Max Print Speed' },
            { val: '12+ mo', label: 'Max Print Durability' },
            { val: '48h', label: 'Sample Turnaround' },
          ].map(({ val, label }) => (
            <div key={label} className="stat-card text-center">
              <p className="text-2xl font-bold text-forest-700 font-serif">{val}</p>
              <p className="text-xs text-gray-500 mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
