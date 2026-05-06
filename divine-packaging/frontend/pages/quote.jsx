import { useEffect } from 'react';
import { useRouter } from 'next/router';
import Layout from '../components/Layout';
import QuoteBuilder from '../components/QuoteBuilder';
import { useQuoteStore } from '../lib/store';
import { PRODUCTS } from '../lib/constants';

export default function QuotePage() {
  const router = useRouter();
  const { setProduct, reset } = useQuoteStore();

  // Reset quote on page load (unless coming from products with a product ID)
  useEffect(() => {
    const { product: productId } = router.query;
    if (productId) {
      const found = PRODUCTS.find((p) => p.id === parseInt(productId));
      if (found) {
        reset();
        setProduct(found);
      }
    } else {
      reset();
    }
  }, [router.query]);

  return (
    <Layout title="Custom Quote" description="Build your custom packaging quote in 7 easy steps. Instant price estimate.">
      {/* Page Hero */}
      <section className="bg-hero-gradient text-white py-12">
        <div className="bg-corrugated absolute opacity-30 inset-0 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <span className="badge badge-orange mb-4">Instant Estimate</span>
          <h1 className="text-5xl font-bold mb-3">Custom Quote Builder</h1>
          <p className="text-white/75 max-w-xl text-lg">
            Configure your packaging order in 7 steps. Get an instant price estimate, then submit to our sales team.
          </p>
        </div>
      </section>

      {/* Builder */}
      <QuoteBuilder />

      {/* FAQ below builder */}
      <div className="max-w-2xl mx-auto px-4 pb-20">
        <h3 className="text-xl font-bold mb-6 text-center">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {[
            ['How accurate is the estimate?', 'Our estimates are within ±10% of final pricing. The sales team confirms exact pricing within 24 hours based on current material costs and production schedule.'],
            ['What is the minimum order quantity (MOQ)?', 'MOQ varies by product — typically 50–2,000 units. Higher quantities unlock 3–15% volume discounts.'],
            ['How do I pay for my order?', 'Payment is via bank transfer (T/T) for international orders, or bKash/Nagad for domestic orders. A 30% deposit is required to begin production.'],
            ['Can I get a sample before ordering?', 'Yes! Sample boxes are available for most products. Contact our team at samples@divinequalitypackaging.com.'],
            ['Do you support artwork/design services?', 'Yes, our design team can create or refine your artwork for an additional fee. Upload your file in the quote form.'],
          ].map(([q, a]) => (
            <details key={q} className="bg-white rounded-xl border border-parchment p-5 group">
              <summary className="font-semibold text-forest-900 cursor-pointer list-none flex justify-between items-center">
                {q}
                <span className="text-gray-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="mt-3 text-sm text-gray-600 leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Layout>
  );
}
