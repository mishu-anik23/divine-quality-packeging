/**
 * Database Seed
 * Inserts initial product data
 * Run: node db/seed.js
 */
require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  host:     process.env.DB_HOST     || 'localhost',
  port:     parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME     || 'divine_packaging',
  user:     process.env.DB_USER     || 'postgres',
  password: process.env.DB_PASSWORD || '',
  ssl:      process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
});

const PRODUCTS = [
  {
    name: 'Standard Corrugated Box',       slug: 'standard-corrugated-box',
    category: 'corrugated', material_type: 'corrugated',
    material: 'Single-Wall B-Flute',        base_price_per_unit: 1.80,
    moq: 500, eco_certified: true, thermal_printing: false,
    tags: ['FSC Certified','Recyclable','Export Ready'],
    description: 'Versatile single-wall corrugated boxes ideal for retail, e-commerce, and light industrial goods.',
    specs: { wallType: 'Single-wall B-Flute', maxLoad: '15 kg', burstStrength: '200 kPa', recycledContent: '60%' },
  },
  {
    name: 'Heavy-Duty Double-Wall Box',     slug: 'heavy-duty-double-wall-box',
    category: 'corrugated', material_type: 'corrugated',
    material: 'Double-Wall BC-Flute',       base_price_per_unit: 3.20,
    moq: 200, eco_certified: true, thermal_printing: false,
    tags: ['Heavy Duty','Export Ready','Stacking'],
    description: 'Double-wall BC-flute construction for heavy, fragile, or long-distance shipments.',
    specs: { wallType: 'Double-wall BC-Flute', maxLoad: '40 kg', burstStrength: '400 kPa', recycledContent: '55%' },
  },
  {
    name: 'Biodegradable Mailer Box',       slug: 'biodegradable-mailer-box',
    category: 'eco', material_type: 'biodegradable',
    material: '100% Recycled Pulp',         base_price_per_unit: 2.10,
    moq: 300, eco_certified: true, thermal_printing: true,
    tags: ['Biodegradable','Carbon Neutral','E-Commerce'],
    description: 'Fully compostable mailer box made from 100% post-consumer recycled pulp.',
    specs: { wallType: 'Single-wall E-Flute', maxLoad: '5 kg', decomposition: '180 days', recycledContent: '100%' },
  },
  {
    name: 'Thermal-Printed Sleeve',         slug: 'thermal-printed-sleeve',
    category: 'thermal', material_type: 'corrugated',
    material: 'Thermal-Coated Kraft',       base_price_per_unit: 1.50,
    moq: 1000, eco_certified: false, thermal_printing: true,
    tags: ['Variable Data','Barcode Ready','High Resolution'],
    description: 'Corrugated sleeves with thermal-coated surface for direct and transfer thermal printing.',
    specs: { printResolution: '600 DPI', wallType: 'Single-wall E-Flute', resistance: 'Water Resistant', recycledContent: '40%' },
  },
  {
    name: 'Die-Cut Custom Shape',           slug: 'die-cut-custom-shape',
    category: 'custom', material_type: 'corrugated',
    material: 'E-Flute Micro-Corrugated',   base_price_per_unit: 4.50,
    moq: 100, eco_certified: true, thermal_printing: true,
    tags: ['Custom Shape','Premium','Retail'],
    description: 'Precisely die-cut to any custom shape. E-flute micro-corrugated for high-quality printing.',
    specs: { wallType: 'E-Flute Micro', maxLoad: '8 kg', tolerance: '±0.5 mm', recycledContent: '65%' },
  },
  {
    name: 'Industrial Pallet Box',          slug: 'industrial-pallet-box',
    category: 'industrial', material_type: 'corrugated',
    material: 'Triple-Wall AAA Flute',      base_price_per_unit: 8.90,
    moq: 50, eco_certified: false, thermal_printing: false,
    tags: ['Heavy Load','Forklift Safe','Industrial'],
    description: 'Triple-wall AAA corrugated pallet boxes for heavy industrial goods.',
    specs: { wallType: 'Triple-wall AAA', maxLoad: '500 kg', ECT: '90 kN/m', recycledContent: '50%' },
  },
  {
    name: 'Eco Food-Grade Tray',            slug: 'eco-food-grade-tray',
    category: 'eco', material_type: 'biodegradable',
    material: 'Food-Safe Biodegradable',    base_price_per_unit: 0.85,
    moq: 2000, eco_certified: true, thermal_printing: false,
    tags: ['Food Grade','Compostable','FSC Certified'],
    description: 'Open-top trays from FDA-approved compostable materials for food retail.',
    specs: { foodSafe: 'FDA & EU Approved', wallType: 'Single-wall F-Flute', decomposition: '90 days', recycledContent: '100%' },
  },
  {
    name: 'Thermal Transfer Label Box',     slug: 'thermal-transfer-label-box',
    category: 'thermal', material_type: 'corrugated',
    material: 'Resin-Coated Surface',       base_price_per_unit: 2.30,
    moq: 500, eco_certified: false, thermal_printing: true,
    tags: ['Weather Proof','High Resolution','Long Life'],
    description: 'Thermal transfer printing on resin-coated corrugated surfaces. Prints last 12+ months.',
    specs: { printResolution: '600 DPI', durability: '12+ months', resistance: 'UV + Moisture', recycledContent: '45%' },
  },
  {
    name: 'Retail Display Box',             slug: 'retail-display-box',
    category: 'custom', material_type: 'corrugated',
    material: 'Premium White-Top Liner',    base_price_per_unit: 3.70,
    moq: 200, eco_certified: true, thermal_printing: true,
    tags: ['Full Color','Point of Sale','Premium'],
    description: 'Premium white-top corrugated display boxes for retail shelf placement.',
    specs: { wallType: 'B-Flute White-Top', printColors: 'Up to 6 colors', maxLoad: '10 kg', recycledContent: '60%' },
  },
  {
    name: 'Corrugated Tube / Core',         slug: 'corrugated-tube-core',
    category: 'industrial', material_type: 'corrugated',
    material: 'Spiral-Wound Kraft',         base_price_per_unit: 1.20,
    moq: 1000, eco_certified: true, thermal_printing: false,
    tags: ['Industrial','Textile','Recyclable'],
    description: 'Spiral-wound kraft paper tubes for textile, film, and foil winding.',
    specs: { wallThickness: '3–15 mm', innerDia: '25–300 mm', length: 'Custom', recycledContent: '70%' },
  },
  {
    name: 'Honeycomb Panel Board',          slug: 'honeycomb-panel-board',
    category: 'eco', material_type: 'biodegradable',
    material: '100% Paper Honeycomb',       base_price_per_unit: 5.60,
    moq: 100, eco_certified: true, thermal_printing: false,
    tags: ['Lightweight','Eco','Furniture Packaging'],
    description: 'Paper honeycomb panels — outstanding strength-to-weight ratio. Foam/wood replacement.',
    specs: { cellSize: '15 mm', thickness: '10–50 mm', compression: '1200 kPa', recycledContent: '90%' },
  },
  {
    name: 'Custom Printed Mailer',          slug: 'custom-printed-mailer',
    category: 'custom', material_type: 'corrugated',
    material: 'Kraft with White Inner',     base_price_per_unit: 1.95,
    moq: 500, eco_certified: true, thermal_printing: true,
    tags: ['E-Commerce','Branding','Self-Locking'],
    description: 'Self-locking mailer boxes with custom exterior printing. No tape required.',
    specs: { wallType: 'E-Flute', closure: 'Self-locking tabs', print: 'Flexo + Thermal', recycledContent: '65%' },
  },
];

async function seed() {
  const client = await pool.connect();
  console.log('🟢  Connected — seeding products...');
  try {
    for (const p of PRODUCTS) {
      await client.query(
        `INSERT INTO products
           (name, slug, category, material_type, material, base_price_per_unit, moq,
            eco_certified, thermal_printing, tags, description, specs, is_active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,true)
         ON CONFLICT (slug) DO UPDATE SET
           base_price_per_unit = EXCLUDED.base_price_per_unit,
           updated_at = NOW()`,
        [p.name, p.slug, p.category, p.material_type, p.material,
         p.base_price_per_unit, p.moq, p.eco_certified, p.thermal_printing,
         p.tags, p.description, JSON.stringify(p.specs)]
      );
    }
    console.log(`✅  Seeded ${PRODUCTS.length} products.`);
  } catch (err) {
    console.error('❌  Seed error:', err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

seed();
