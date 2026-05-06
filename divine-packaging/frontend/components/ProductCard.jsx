import { useCurrencyStore } from '../lib/store';
import { useRouter } from 'next/router';

export default function ProductCard({ product, onQuote }) {
  const { format } = useCurrencyStore();
  const router = useRouter();

  const handleQuote = () => {
    if (onQuote) {
      onQuote(product);
    } else {
      router.push(`/quote?product=${product.id}`);
    }
  };

  return (
    <div className="card overflow-hidden flex flex-col">
      {/* Image / Icon Area */}
      <div className="relative bg-card-gradient h-40 flex items-center justify-center border-b border-parchment">
        <span className="text-6xl">{product.icon}</span>

        {product.ecoCertified && (
          <span className="absolute top-3 right-3 badge badge-green text-[10px]">
            ECO ✓
          </span>
        )}
        {product.thermalPrinting && (
          <span className="absolute top-3 left-3 badge badge-orange text-[10px]">
            THERMAL
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {product.tags.slice(0, 3).map((t) => (
            <span key={t} className="badge badge-gray">{t}</span>
          ))}
        </div>

        {/* Name & Material */}
        <h3 className="font-bold text-forest-900 text-base mb-1 leading-tight" style={{ fontFamily: 'Poppins, sans-serif' }}>
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mb-3">{product.material}</p>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-2">
          {product.description}
        </p>

        {/* Quick Specs */}
        {product.specs && (
          <div className="grid grid-cols-2 gap-1.5 mb-4">
            {Object.entries(product.specs).slice(0, 2).map(([k, v]) => (
              <div key={k} className="bg-forest-50 rounded-lg px-2.5 py-1.5 border border-forest-100">
                <p className="text-[9px] text-forest-600 uppercase tracking-wide font-semibold">
                  {k.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-xs font-bold text-forest-900">{v}</p>
              </div>
            ))}
          </div>
        )}

        {/* Price & Action */}
        <div className="flex items-center justify-between pt-3 border-t border-parchment">
          <div>
            <p className="text-xl font-bold text-forest-600">{format(product.basePricePerUnit)}</p>
            <p className="text-[10px] text-gray-400">per unit · MOQ {product.moq.toLocaleString()}</p>
          </div>
          <button
            onClick={handleQuote}
            className="btn-primary btn-sm text-sm"
          >
            Quote →
          </button>
        </div>
      </div>
    </div>
  );
}
