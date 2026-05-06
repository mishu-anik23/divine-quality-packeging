import { useState, useMemo } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import ProductCard from '../components/ProductCard';
import { PRODUCTS, CATEGORIES } from '../lib/constants';
import { useCurrencyStore } from '../lib/store';
import { useQuoteStore } from '../lib/store';
import clsx from 'clsx';

export default function ProductsPage() {
  const router = useRouter();
  const { currency } = useCurrencyStore();
  const setProduct = useQuoteStore((s) => s.setProduct);
  const [cat, setCat]     = useState(router.query.cat || 'all');
  const [search, setSearch] = useState('');
  const [ecoOnly, setEcoOnly] = useState(false);
  const [thermalOnly, setThermalOnly] = useState(false);
  const [sortBy, setSortBy] = useState('default');

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (cat !== 'all') list = list.filter((p) => p.category === cat);
    if (ecoOnly)    list = list.filter((p) => p.ecoCertified);
    if (thermalOnly) list = list.filter((p) => p.thermalPrinting);
    if (search) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.material.toLowerCase().includes(q) || p.tags.some((t) => t.toLowerCase().includes(q)));
    }
    if (sortBy === 'price-asc')  list.sort((a, b) => a.basePricePerUnit - b.basePricePerUnit);
    if (sortBy === 'price-desc') list.sort((a, b) => b.basePricePerUnit - a.basePricePerUnit);
    if (sortBy === 'moq-asc')    list.sort((a, b) => a.moq - b.moq);
    return list;
  }, [cat, ecoOnly, thermalOnly, search, sortBy]);

  const handleQuote = (product) => {
    setProduct(product);
    router.push('/quote');
  };

  return (
    <Layout title="Products" description="Browse our complete corrugated, eco, thermal, and custom packaging catalog.">

      {/* Header */}
      <section className="bg-hero-gradient text-white py-14">
        <div className="bg-corrugated absolute opacity-30 inset-0 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <span className="badge badge-green mb-4">500+ Product Types</span>
          <h1 className="text-5xl font-bold mb-3">Product Catalog</h1>
          <p className="text-white/75 text-lg max-w-xl">
            Complete range of corrugated, eco-friendly, thermal, and custom packaging. All sizes, all materials. Prices in {currency}.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Filters Bar */}
        <div className="bg-white rounded-2xl border border-parchment p-5 mb-8 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <input
                className="input"
                type="text"
                placeholder="🔍  Search products, materials, tags..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            {/* Sort */}
            <select
              className="input w-full lg:w-48"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="moq-asc">MOQ: Low → High</option>
            </select>
            {/* Toggles */}
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={ecoOnly}
                  onChange={(e) => setEcoOnly(e.target.checked)}
                  className="w-4 h-4 accent-forest-600"
                />
                <span className="text-sm font-semibold text-gray-700">🌱 Eco Only</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={thermalOnly}
                  onChange={(e) => setThermalOnly(e.target.checked)}
                  className="w-4 h-4 accent-thermal-500"
                />
                <span className="text-sm font-semibold text-gray-700">🖨️ Thermal</span>
              </label>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 mt-4">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className={clsx('filter-tab', cat === c.id && 'active')}
              >
                {c.icon} {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Currency Notice */}
        <div className="flex items-center gap-2 text-sm text-forest-700 bg-forest-50 border border-forest-100 rounded-xl px-4 py-3 mb-6">
          <span>💱</span>
          <span>Prices shown in <strong>{currency}</strong> per unit at MOQ. Change currency in the top navigation bar.</span>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-5">
          <p className="text-sm text-gray-500">
            Showing <strong className="text-gray-800">{filtered.length}</strong> product{filtered.length !== 1 ? 's' : ''}
          </p>
          {(ecoOnly || thermalOnly || search) && (
            <button
              onClick={() => { setEcoOnly(false); setThermalOnly(false); setSearch(''); setCat('all'); }}
              className="text-xs text-thermal-500 font-semibold hover:underline"
            >
              Clear all filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} onQuote={handleQuote} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-xl font-bold text-gray-600 mb-2">No products found</p>
            <p className="text-gray-400 text-sm">Try adjusting your filters or search term.</p>
          </div>
        )}

        {/* Custom CTA */}
        <div className="mt-16 bg-forest-900 rounded-3xl p-10 text-white text-center">
          <h3 className="text-3xl font-bold mb-3">Don't See What You Need?</h3>
          <p className="text-white/70 mb-6 max-w-lg mx-auto">
            We manufacture custom packaging to any specification. Tell us your requirements and we'll provide a tailored solution.
          </p>
          <a href="/contact" className="btn-secondary">Contact Our Team →</a>
        </div>
      </div>
    </Layout>
  );
}
