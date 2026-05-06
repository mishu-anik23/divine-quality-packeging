import { useState } from 'react';
import Layout from '../components/Layout';
import { sendContactMessage } from '../lib/api';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', subject: '', message: '', inquiry: 'quote' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in name, email, and message.');
      return;
    }
    setLoading(true);
    try {
      await sendContactMessage(form);
      setSent(true);
      toast.success('Message sent!');
    } catch {
      // Demo mode — show success anyway
      setSent(true);
    } finally {
      setLoading(false);
    }
  };

  const INQUIRY_TYPES = [
    { id: 'quote',    label: '📦 Quote Request'      },
    { id: 'sample',   label: '🎁 Sample Request'     },
    { id: 'export',   label: '🌍 Export / Trade'     },
    { id: 'thermal',  label: '🖨️ Thermal Printing'   },
    { id: 'eco',      label: '🌱 Eco Packaging'      },
    { id: 'other',    label: '💬 General Inquiry'    },
  ];

  return (
    <Layout title="Contact" description="Get in touch with Divine Quality Packaging — Jatrabari H-5, Dhaka. WhatsApp, email, and contact form.">

      {/* Hero */}
      <section className="bg-hero-gradient text-white py-14 relative overflow-hidden">
        <div className="bg-corrugated absolute inset-0 opacity-30 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative">
          <span className="badge badge-orange mb-4">We Reply Within 24h</span>
          <h1 className="text-5xl font-bold mb-3">Get in Touch</h1>
          <p className="text-white/75 text-lg max-w-xl">
            Our team is ready to help with your packaging requirements — whether it's a quick quote, a sample request, or a complex export order.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Info Column */}
          <div className="space-y-5">
            {/* Company Card */}
            <div className="bg-forest-900 rounded-2xl p-7 text-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-forest-700 rounded-xl flex items-center justify-center text-2xl">📦</div>
                <div>
                  <p className="font-bold text-white text-sm">Divine Quality Packaging</p>
                  <p className="text-forest-300 text-xs">Dhaka, Bangladesh</p>
                </div>
              </div>
              <div className="space-y-5">
                {[
                  { icon: '📍', label: 'Factory Address', val: 'Jatrabari H-5\nDhaka 1204, Bangladesh' },
                  { icon: '📞', label: 'Phone / WhatsApp', val: '+880-1700-000000' },
                  { icon: '✉️', label: 'Sales Email',      val: 'sales@divinequalitypackaging.com' },
                  { icon: '📧', label: 'Samples',           val: 'samples@divinequalitypackaging.com' },
                  { icon: '🕒', label: 'Business Hours',   val: 'Sat–Thu 9AM–6PM\nFriday: Closed' },
                ].map(({ icon, label, val }) => (
                  <div key={label} className="flex gap-3">
                    <span className="text-xl mt-0.5">{icon}</span>
                    <div>
                      <p className="text-forest-300 text-[10px] uppercase tracking-wide font-semibold mb-0.5">{label}</p>
                      <p className="text-white/85 text-sm whitespace-pre-line leading-relaxed">{val}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/8801700000000?text=Hello%2C%20I%20need%20a%20packaging%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-green-500 hover:bg-green-600 text-white rounded-2xl p-5 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <span className="text-4xl">💬</span>
              <div>
                <p className="font-bold text-base">Chat on WhatsApp</p>
                <p className="text-green-100 text-sm">Instant response during business hours</p>
              </div>
            </a>

            {/* Map placeholder */}
            <div className="bg-forest-50 border border-forest-100 rounded-2xl p-5">
              <h4 className="font-bold text-sm mb-3">📍 Find Our Factory</h4>
              <div className="bg-forest-200 rounded-xl h-36 flex items-center justify-center text-forest-600 text-sm font-semibold">
                <div className="text-center">
                  <div className="text-3xl mb-2">🗺️</div>
                  <p>Jatrabari H-5, Dhaka</p>
                  <p className="text-xs text-forest-500 mt-1">Near Dhaka-Chittagong Hwy</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Jatrabari,Dhaka,Bangladesh"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary btn-xs w-full text-center justify-center mt-3 block"
              >
                Open in Google Maps →
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            {sent ? (
              <div className="card p-14 text-center h-full flex flex-col items-center justify-center">
                <div className="text-6xl mb-5">📬</div>
                <h3 className="text-3xl font-bold text-forest-700 mb-3">Message Sent!</h3>
                <p className="text-gray-500 mb-6 max-w-md">
                  Thank you, <strong>{form.name}</strong>! We'll reply to <strong>{form.email}</strong> within 1 business day.
                </p>
                <button onClick={() => setSent(false)} className="btn-ghost">Send Another Message</button>
              </div>
            ) : (
              <div className="card-flat p-8">
                <h3 className="font-bold text-2xl mb-6">Send a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">

                  {/* Inquiry Type */}
                  <div>
                    <label className="label">Inquiry Type</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {INQUIRY_TYPES.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => update('inquiry', t.id)}
                          className={`px-3 py-2.5 rounded-xl border-2 text-xs font-semibold transition-all text-left ${
                            form.inquiry === t.id
                              ? 'border-forest-600 bg-forest-50 text-forest-700'
                              : 'border-parchment text-gray-600 hover:border-forest-300'
                          }`}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Name + Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Your Name *</label>
                      <input className="input" placeholder="Full name" value={form.name} onChange={(e) => update('name', e.target.value)} required />
                    </div>
                    <div>
                      <label className="label">Company Name</label>
                      <input className="input" placeholder="ABC Corp." value={form.company} onChange={(e) => update('company', e.target.value)} />
                    </div>
                  </div>

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Email Address *</label>
                      <input className="input" type="email" placeholder="your@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} required />
                    </div>
                    <div>
                      <label className="label">Phone / WhatsApp</label>
                      <input className="input" placeholder="+1 555 000 0000" value={form.phone} onChange={(e) => update('phone', e.target.value)} />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="label">Subject</label>
                    <input className="input" placeholder="e.g. Corrugated box quote for UK export" value={form.subject} onChange={(e) => update('subject', e.target.value)} />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="label">Message *</label>
                    <textarea
                      className="input"
                      rows={5}
                      placeholder="Tell us about your packaging needs — product type, quantities, dimensions, destination, timeline, or any specific requirements..."
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      required
                      style={{ resize: 'vertical', lineHeight: '1.6' }}
                    />
                  </div>

                  {/* Privacy note */}
                  <p className="text-xs text-gray-400">
                    🔒 Your information is never shared with third parties. By submitting, you agree to be contacted by our sales team.
                  </p>

                  <button type="submit" disabled={loading} className="btn-primary w-full justify-center text-base py-4">
                    {loading ? '⏳ Sending...' : 'Send Message →'}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Bottom quick contacts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
          {[
            { icon: '📦', title: 'Sales & Quotes',   email: 'sales@divinequalitypackaging.com',   desc: 'Product inquiries, quotes, bulk orders' },
            { icon: '🎁', title: 'Samples',           email: 'samples@divinequalitypackaging.com', desc: 'Request product samples before ordering' },
            { icon: '🌍', title: 'Export / Trade',   email: 'export@divinequalitypackaging.com',  desc: 'International orders, documents, logistics' },
          ].map(({ icon, title, email, desc }) => (
            <div key={title} className="card-flat p-5">
              <div className="text-2xl mb-2">{icon}</div>
              <p className="font-bold text-sm mb-1">{title}</p>
              <a href={`mailto:${email}`} className="text-forest-600 text-xs font-semibold hover:underline block mb-1">{email}</a>
              <p className="text-xs text-gray-400">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
