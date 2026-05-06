import Link from 'next/link';
import Layout from '../components/Layout';
import { CERTIFICATIONS } from '../lib/constants';

const TIMELINE = [
  { year: '2008', title: 'Founded in Jatrabari', desc: 'Divine Quality Packaging established as a small corrugated box workshop in Jatrabari H-5, Dhaka.' },
  { year: '2011', title: 'First Export Order', desc: 'Secured first international export contract to supply corrugated packaging to a UAE retailer.' },
  { year: '2014', title: 'FSC Certification', desc: 'Achieved Forest Stewardship Council (FSC) certification, enabling entry into premium European markets.' },
  { year: '2016', title: 'Thermal Printing Division', desc: 'Invested in industrial direct and transfer thermal printing equipment, expanding our service range.' },
  { year: '2019', title: 'Eco Line Launch', desc: 'Launched our 100% biodegradable and compostable packaging line to meet growing global eco-demand.' },
  { year: '2021', title: 'ISO 14001:2015', desc: 'Achieved ISO 14001 Environmental Management certification. Reduced carbon footprint by 40%.' },
  { year: '2023', title: '50 Countries Milestone', desc: 'Crossed 50 export destination countries. Expanded facility to double production capacity.' },
  { year: '2025', title: 'Digital Transformation', desc: 'Launched online quote builder, cross-border trade tools, and full e-commerce ordering system.' },
];

const TEAM = [
  { name: 'Md. Rahman Hossain', role: 'Managing Director', emoji: '👨‍💼', bio: '20+ years in packaging manufacturing. Founded DQP with a vision for sustainable export packaging from Bangladesh.' },
  { name: 'Fatema Begum',       role: 'Head of Production',emoji: '👩‍🏭', bio: 'Oversees the complete production line at Jatrabari. Expert in corrugated engineering and quality assurance.' },
  { name: 'Arif Chowdhury',    role: 'Export Manager',     emoji: '🌍', bio: 'Manages all international sales, trade documentation, and freight partnerships across 50+ countries.' },
  { name: 'Nusrat Islam',      role: 'Eco & Compliance',   emoji: '🌿', bio: 'Leads our environmental compliance programme, FSC chain-of-custody, and EU green packaging certifications.' },
];

const FACILITY = [
  { icon: '🏭', label: 'Factory Area',        value: '12,000 sq ft' },
  { icon: '⚙️', label: 'Production Lines',   value: '4 active lines'  },
  { icon: '👷', label: 'Skilled Workers',     value: '120+'            },
  { icon: '📦', label: 'Monthly Capacity',   value: '1M+ units'       },
  { icon: '🌿', label: 'Recycled Input',      value: '≥60% avg.'      },
  { icon: '⚡',  label: 'Solar Coverage',     value: '30% of energy'   },
];

export default function AboutPage() {
  return (
    <Layout title="About Us" description="Learn about Divine Quality Packaging — our history, facility, team, and environmental commitment in Jatrabari, Dhaka.">

      {/* Hero */}
      <section className="bg-hero-gradient text-white py-20 relative overflow-hidden">
        <div className="bg-corrugated absolute inset-0 opacity-30 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="badge badge-green mb-4">Est. 2008 · Jatrabari, Dhaka</span>
            <h1 className="text-5xl font-bold mb-5 leading-tight">
              Packaging Dhaka's<br />
              <span className="text-forest-300">Manufacturing Legacy</span>
            </h1>
            <p className="text-white/75 text-lg leading-relaxed">
              For over 15 years, Divine Quality Packaging has been manufacturing world-class corrugated and eco-friendly packaging from the heart of Dhaka — serving clients across 50+ countries.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[['15+','Years of experience'],['50+','Export countries'],['120+','Skilled workers'],['1M+','Units per month']].map(([v, l]) => (
              <div key={l} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/15">
                <p className="text-3xl font-bold text-forest-300 font-serif mb-1">{v}</p>
                <p className="text-white/60 text-sm">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-14">

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center mb-20">
          <div>
            <span className="badge badge-green mb-4">Our Story</span>
            <h2 className="text-4xl font-bold mb-5">Born in Jatrabari,<br /><span className="text-forest-700">Built for the World</span></h2>
            <div className="space-y-4 text-gray-600 text-[15px] leading-relaxed">
              <p>Divine Quality Packaging was founded in 2008 in the industrial heart of Jatrabari H-5, Dhaka — one of Bangladesh's most active manufacturing corridors. Starting as a small corrugated box workshop with just 12 workers, we've grown into a full-service packaging manufacturer serving global clients.</p>
              <p>Today our 12,000 sq ft facility operates 4 production lines capable of producing over 1 million packaging units per month. From single-wall retail boxes to triple-wall industrial pallet containers, from biodegradable food trays to thermally-printed variable-data sleeves — we manufacture it all.</p>
              <p>Our commitment to sustainability, precision manufacturing, and trade compliance has earned us certifications from FSC, ISO, and Bangladesh's Export Promotion Bureau — enabling us to serve clients in the EU, USA, Middle East, and Asia with confidence.</p>
            </div>
          </div>
          <div className="bg-forest-900 rounded-3xl p-8 text-white">
            <h3 className="text-xl font-bold mb-6">The Jatrabari Facility</h3>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {FACILITY.map(({ icon, label, value }) => (
                <div key={label} className="bg-white/8 rounded-xl p-4">
                  <div className="text-2xl mb-2">{icon}</div>
                  <p className="text-xs text-white/50 uppercase tracking-wide mb-1">{label}</p>
                  <p className="font-bold text-forest-300 text-sm">{value}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-white/10 pt-5">
              <p className="text-sm text-white/60 leading-relaxed">📍 Jatrabari H-5, Dhaka 1204, Bangladesh · 10 minutes from Dhaka-Chittagong Highway</p>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12">Our Journey</h2>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-parchment hidden lg:block" />
            <div className="space-y-8">
              {TIMELINE.map((t, i) => (
                <div key={t.year} className={`flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-8 ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}>
                  <div className={`lg:w-1/2 ${i % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <div className="card-flat p-5 inline-block w-full lg:w-auto max-w-sm">
                      <p className="text-thermal-500 font-bold text-xl font-mono mb-1">{t.year}</p>
                      <h3 className="font-bold text-forest-900 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{t.title}</h3>
                      <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden lg:flex w-5 h-5 bg-forest-600 rounded-full border-4 border-paper flex-shrink-0 z-10" />
                  <div className="lg:w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-3">Meet the Team</h2>
          <p className="text-gray-500 text-center mb-10">The people behind Divine Quality Packaging.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM.map((m) => (
              <div key={m.name} className="card p-6 text-center">
                <div className="text-5xl mb-4">{m.emoji}</div>
                <h3 className="font-bold text-forest-900 mb-1" style={{ fontFamily: 'Poppins, sans-serif' }}>{m.name}</h3>
                <p className="text-thermal-500 text-xs font-semibold uppercase tracking-wide mb-3">{m.role}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-center mb-3">Certifications & Memberships</h2>
          <p className="text-gray-500 text-center mb-10">Industry recognition that backs our quality and compliance claims.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((c) => (
              <div key={c.name} className="card p-5 text-center">
                <div className="text-4xl mb-3">{c.icon}</div>
                <p className="font-bold text-sm text-forest-900">{c.name}</p>
                <p className="text-xs text-gray-400 mt-1 leading-tight">{c.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="bg-cream rounded-3xl p-10">
          <h2 className="text-3xl font-bold text-center mb-10">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'Precision',    desc: 'Every box is manufactured to exact specification. Tolerances of ±0.5 mm maintained across all lines.' },
              { icon: '🌱', title: 'Sustainability',desc: 'Environmental responsibility is built into our production process — not added on as an afterthought.' },
              { icon: '🤝', title: 'Reliability',  desc: 'Commitments are kept. Lead times, quality standards, and communication are always delivered as promised.' },
              { icon: '🌍', title: 'Global Reach', desc: 'Export expertise, multi-currency pricing, and full trade documentation for seamless cross-border orders.' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="text-center">
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className="font-bold text-forest-900 mb-2" style={{ fontFamily: 'Poppins, sans-serif' }}>{title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <h3 className="text-3xl font-bold mb-4">Ready to Work With Us?</h3>
          <p className="text-gray-500 mb-6">Get a custom quote or reach our team directly.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/quote" className="btn-primary text-base px-8 py-4">Get a Quote →</Link>
            <Link href="/contact" className="btn-ghost text-base px-8 py-4">Contact Us</Link>
          </div>
        </div>
      </div>
    </Layout>
  );
}
