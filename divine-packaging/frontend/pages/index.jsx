import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CERTIFICATIONS } from '../lib/constants';

const FEATURED = PRODUCTS.slice(0, 6);

const STATS = [
  { value: '500+',  label: 'Product Types' },
  { value: '50+',   label: 'Export Countries' },
  { value: '15+',   label: 'Years Experience' },
  { value: '1M+',   label: 'Units/Month' },
];

const CAPABILITIES = [
  { icon: '📦', title: 'Corrugated Packaging',    desc: 'Single, double & triple-wall boxes. B, C, E & F flute options for every application.', color: 'bg-forest-50 border-forest-100' },
  { icon: '🌱', title: 'Eco & Biodegradable',      desc: 'FSC-certified, 100% recycled materials. Compostable options meeting EU & US standards.', color: 'bg-green-50 border-green-100' },
  { icon: '🖨️', title: 'Thermal Printing',         desc: 'Direct & transfer thermal printing on corrugated. Variable data, barcodes, QR codes.', color: 'bg-thermal-50 border-thermal-200' },
  { icon: '✂️', title: 'Custom Die-Cut',           desc: 'Precision die-cutting to any shape. E-flute micro-corrugated for retail-quality results.', color: 'bg-blue-50 border-blue-100' },
  { icon: '🌍', title: 'Export Ready',              desc: 'Full documentation support: proforma invoice, packing lists, C/O, phytosanitary certs.', color: 'bg-purple-50 border-purple-100' },
  { icon: '🏭', title: 'Complete Production Line', desc: 'Fully integrated facility at Jatrabari H-5 — from raw material to finished, packed goods.', color: 'bg-amber-50 border-amber-100' },
];

const PROCESS = [
  { num: '01', title: 'Select Product', desc: 'Choose packaging type, material & size from our 500+ product catalog.' },
  { num: '02', title: 'Configure & Quote', desc: 'Enter dimensions, quantity & printing specs. Get an instant price estimate.' },
  { num: '03', title: 'Confirm Order', desc: 'Review your quote, upload artwork, and submit your formal order request.' },
  { num: '04', title: 'Production & Ship', desc: 'We manufacture in Dhaka and ship worldwide with full export documentation.' },
];

export default function HomePage() {
  return (
    <Layout>
      {/* ── HERO ───────────────────────────────────────────────────────────── */}
      <section className="bg-hero-gradient text-white relative overflow-hidden">
        <div className="bg-corrugated absolute inset-0 pointer-events-none" />
        <div className="section relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className="animate-fade-up">
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="badge badge-orange">🌍 Export Ready</span>
                <span className="badge badge-green">🌱 FSC Certified</span>
                <span className="badge" style={{ background: 'rgba(255,255,255,0.15)', color: '#fff' }}>📦 50+ Countries</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight mb-6 font-serif">
                Premium Packaging<br />
                <span className="text-forest-300">From Dhaka</span><br />
                <span className="text-thermal-300">To the World.</span>
              </h1>
              <p className="text-lg text-white/80 leading-relaxed mb-8 max-w-lg">
                Full-service corrugated & biodegradable packaging manufacturer at Jatrabari H-5, Dhaka. Complete production line including thermal printing — serving global clients across 50+ countries.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/quote" className="btn-secondary text-base px-8 py-4">
                  Request a Quote ↗
                </Link>
                <Link href="/products" className="btn-outline-white text-base px-8 py-4">
                  View Products
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-4 gap-6 mt-12 pt-8 border-t border-white/15">
                {STATS.map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-bold text-forest-300 font-serif">{s.value}</p>
                    <p className="text-xs text-white/50 mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Floating visual */}
            <div className="hidden lg:flex relative h-80 items-center justify-center">
              <div className="animate-float w-36 h-36 bg-thermal-500 rounded-2xl flex items-center justify-center text-6xl shadow-2xl absolute top-0 left-8" style={{ animationDelay: '0s' }}>📦</div>
              <div className="animate-float w-28 h-28 bg-forest-600 rounded-2xl flex items-center justify-center text-5xl shadow-2xl absolute top-16 right-0" style={{ animationDelay: '1.2s' }}>🌿</div>
              <div className="animate-float w-32 h-32 bg-amber-800 rounded-2xl flex items-center justify-center text-5xl border-4 border-thermal-400 shadow-2xl absolute bottom-4 left-24" style={{ animationDelay: '0.6s' }}>🏭</div>
              <div className="w-44 h-44 rounded-full border-2 border-white/15 flex items-center justify-center text-7xl">♻️</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CAPABILITIES ──────────────────────────────────────────────────── */}
      <section className="section">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Complete Manufacturing Capabilities</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Our Jatrabari facility handles every step — raw material sourcing to export-ready packaging.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAPABILITIES.map((c) => (
            <div key={c.title} className={`rounded-2xl p-6 border ${c.color}`}>
              <div className="text-4xl mb-4">{c.icon}</div>
              <h3 className="font-bold text-forest-900 text-lg mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>{c.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── ORDER PROCESS ─────────────────────────────────────────────────── */}
      <section className="bg-forest-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-14">Order in 4 Simple Steps</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0">
            {PROCESS.map((p, i) => (
              <div key={p.num} className="px-6 py-2 border-l-4 border-thermal-500 lg:border-l-4 lg:border-t-0 first:border-l-4">
                <p className="text-5xl font-bold text-forest-300 font-serif mb-3">{p.num}</p>
                <h3 className="font-bold text-white mb-2">{p.title}</h3>
                <p className="text-sm text-white/60 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/quote" className="btn-secondary text-base px-10 py-4">
              Start Your Order →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────────────────────────────── */}
      <section className="section">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-4xl font-bold mb-2">Featured Products</h2>
            <p className="text-gray-500">Popular packaging solutions from our catalog.</p>
          </div>
          <Link href="/products" className="btn-ghost btn-sm hidden sm:inline-flex">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURED.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
        <div className="text-center mt-8">
          <Link href="/products" className="btn-primary">View Full Catalog →</Link>
        </div>
      </section>

      {/* ── ECO / SUSTAINABILITY ─────────────────────────────────────────── */}
      <section className="bg-cream py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="badge badge-green mb-4">Environmental Commitment</span>
              <h2 className="text-4xl font-bold mb-5 leading-tight">
                Packaging That's<br />
                <span className="text-forest-700">Good for the Earth</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Every product is designed with environmental responsibility at its core. We source only FSC-certified raw materials and use renewable energy throughout our Jatrabari production facility.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[['60%','Recycled content avg.'],['40%','CO₂ reduction'],['100%','FSC materials'],['Zero','Plastic (eco line)']].map(([v,l]) => (
                  <div key={l} className="stat-card">
                    <p className="text-3xl font-bold text-forest-700 font-serif">{v}</p>
                    <p className="text-xs text-gray-500 mt-1">{l}</p>
                  </div>
                ))}
              </div>
              <Link href="/products?cat=eco" className="btn-primary">
                Explore Eco Range →
              </Link>
            </div>

            <div className="bg-forest-700 rounded-3xl p-8 text-white">
              <div className="text-5xl mb-5">🌍</div>
              <h3 className="text-2xl font-bold mb-4">Exporting Sustainability</h3>
              <p className="text-white/80 leading-relaxed mb-6 text-sm">
                Our packaging serves global retailers, food companies, and manufacturers — all with biodegradable options meeting EU & US eco-standards.
              </p>
              <div className="space-y-3">
                {['EU Green Deal Compliant','REACH Regulation Ready','Biodegradable Declaration Available','HS Code 4819.10 Export Ready','Bangladesh EPB Registered'].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm border-b border-white/10 pb-3 last:border-0 last:pb-0">
                    <span className="text-forest-300 font-bold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CERTIFICATIONS ───────────────────────────────────────────────── */}
      <section className="section">
        <h2 className="text-3xl font-bold text-center mb-10">Certifications & Compliance</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {CERTIFICATIONS.map((c) => (
            <div key={c.name} className="card-flat p-4 text-center hover:shadow-card transition-all">
              <div className="text-3xl mb-2">{c.icon}</div>
              <p className="font-bold text-sm text-forest-900">{c.name}</p>
              <p className="text-xs text-gray-400 mt-1">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="bg-thermal-500 py-16">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-white/85 mb-8 text-lg">
            Get a custom quote in minutes. Our team responds within 24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/quote" className="btn-outline-white text-base px-10 py-4">
              Request a Quote ↗
            </Link>
            <a
              href="https://wa.me/8801700000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 bg-white text-thermal-600 font-bold rounded-xl hover:bg-white/90 transition-colors"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
