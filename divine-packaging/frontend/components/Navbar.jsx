import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';
import { useCurrencyStore } from '../lib/store';
import { CURRENCIES } from '../lib/constants';

export default function Navbar() {
  const router = useRouter();
  const { currency, setCurrency, symbols } = useCurrencyStore();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '/',        label: 'Home'            },
    { href: '/products',label: 'Products'        },
    { href: '/quote',   label: 'Get Quote'       },
    { href: '/trade',   label: 'Import/Export'   },
    { href: '/thermal', label: 'Thermal Printing'},
    { href: '/about',   label: 'About'           },
    { href: '/contact', label: 'Contact'         },
  ];

  const isActive = (href) =>
    href === '/' ? router.pathname === '/' : router.pathname.startsWith(href);

  return (
    <nav className="bg-forest-900 sticky top-0 z-50 border-b-4 border-thermal-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 bg-forest-700 rounded-xl flex items-center justify-center text-xl shadow-md">
              📦
            </div>
            <div className="hidden sm:block">
              <p className="text-white font-bold text-sm leading-tight tracking-wide">
                Divine Quality
              </p>
              <p className="text-forest-300 text-[10px] tracking-widest uppercase">
                Packaging · Dhaka
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`nav-link ${isActive(l.href) ? 'active' : ''}`}
              >
                {l.label}
              </Link>
            ))}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            {/* Currency Selector */}
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="bg-white/10 text-white border border-white/20 rounded-lg px-2 py-1.5
                         text-xs font-semibold cursor-pointer outline-none hover:bg-white/20
                         transition-colors focus:ring-2 focus:ring-forest-400"
            >
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code} className="bg-forest-900">
                  {c.code} {c.symbol}
                </option>
              ))}
            </select>

            {/* CTA Button */}
            <Link
              href="/quote"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 bg-thermal-500
                         text-white text-sm font-bold rounded-lg hover:bg-thermal-400
                         transition-colors active:scale-95"
            >
              Get Quote ↗
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              <span className="text-xl">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-forest-900 border-t border-white/10 px-4 pb-4 pt-2">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg text-sm font-semibold mb-1
                          ${isActive(l.href)
                            ? 'bg-forest-600 text-white'
                            : 'text-white/70 hover:bg-white/10 hover:text-white'
                          } transition-all`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/quote"
            onClick={() => setMenuOpen(false)}
            className="block mt-3 text-center px-4 py-3 bg-thermal-500 text-white font-bold rounded-xl"
          >
            Get Quote ↗
          </Link>
        </div>
      )}
    </nav>
  );
}
