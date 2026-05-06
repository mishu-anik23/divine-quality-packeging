import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-white/70 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Company */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-forest-700 rounded-xl flex items-center justify-center text-xl">📦</div>
              <div>
                <p className="text-white font-bold text-sm">Divine Quality Packaging</p>
                <p className="text-forest-300 text-[10px] tracking-widest uppercase">Dhaka, Bangladesh</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Full-service packaging manufacturer producing corrugated, eco-friendly and biodegradable packaging with thermal printing — serving 50+ countries.
            </p>
            <div className="space-y-1.5 text-sm">
              <p>📍 Jatrabari H-5, Dhaka 1204</p>
              <p>📞 +880-1700-000000</p>
              <p>✉️ sales@divinequalitypackaging.com</p>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Products</h4>
            <ul className="space-y-2 text-sm">
              {['Corrugated Boxes','Heavy-Duty Boxes','Biodegradable Packaging','Thermal Printed Boxes','Die-Cut Custom Shapes','Industrial Pallet Boxes','Food-Grade Trays','Honeycomb Panels'].map((p) => (
                <li key={p}><Link href="/products" className="hover:text-forest-300 transition-colors">{p}</Link></li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Services</h4>
            <ul className="space-y-2 text-sm">
              {[
                ['Custom Quote Builder', '/quote'],
                ['Import/Export Hub', '/trade'],
                ['Thermal Printing', '/thermal'],
                ['Artwork Upload & Preview', '/thermal'],
                ['Export Documentation', '/trade'],
                ['Shipping Estimation', '/trade'],
                ['About Our Facility', '/about'],
                ['Contact & WhatsApp', '/contact'],
              ].map(([l, h]) => (
                <li key={l}><Link href={h} className="hover:text-forest-300 transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h4 className="text-white font-semibold mb-4 uppercase tracking-wider text-xs">Certifications</h4>
            <div className="space-y-2">
              {[
                { icon: '🌿', label: 'FSC Certified' },
                { icon: '🌍', label: 'ISO 14001:2015' },
                { icon: '✅', label: 'Bangladesh EPB' },
                { icon: '📋', label: 'ISO 9001:2015' },
                { icon: '🍎', label: 'FDA Food-Safe' },
                { icon: '🇪🇺', label: 'REACH Compliant' },
              ].map(({ icon, label }) => (
                <div key={label} className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 text-sm">
                  <span>{icon}</span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p>© 2025 Divine Quality Packaging. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>HS Code: 4819.10</span>
            <span>Bangladesh EPB Registered</span>
            <Link href="/contact" className="hover:text-forest-300 transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
