const router = require('express').Router();

/* Static freight rate table (USD per kg from Dhaka).
   In production, swap with DHL / FedEx live API calls. */
const RATE_TABLE = {
  US: { ratePerKg: 3.20, dutyRate: 2.0,  transitDays: '10–14', carrier: 'DHL/FedEx' },
  GB: { ratePerKg: 2.80, dutyRate: 4.0,  transitDays: '12–16', carrier: 'DHL'        },
  DE: { ratePerKg: 2.50, dutyRate: 5.5,  transitDays: '14–18', carrier: 'DHL'        },
  FR: { ratePerKg: 2.50, dutyRate: 5.5,  transitDays: '14–18', carrier: 'DHL'        },
  NL: { ratePerKg: 2.40, dutyRate: 5.5,  transitDays: '12–16', carrier: 'DHL'        },
  JP: { ratePerKg: 3.50, dutyRate: 3.0,  transitDays: '8–12',  carrier: 'EMS/DHL'   },
  AU: { ratePerKg: 3.80, dutyRate: 5.0,  transitDays: '12–18', carrier: 'DHL'        },
  CA: { ratePerKg: 3.00, dutyRate: 2.5,  transitDays: '12–16', carrier: 'FedEx'      },
  AE: { ratePerKg: 2.20, dutyRate: 0.5,  transitDays: '5–8',   carrier: 'Emirates'  },
  SG: { ratePerKg: 2.60, dutyRate: 0.0,  transitDays: '6–10',  carrier: 'SingPost'  },
  IN: { ratePerKg: 1.80, dutyRate: 18.0, transitDays: '3–5',   carrier: 'Bluedart'  },
  KR: { ratePerKg: 3.20, dutyRate: 8.0,  transitDays: '7–10',  carrier: 'CJ Logistics'},
  CN: { ratePerKg: 2.10, dutyRate: 10.0, transitDays: '5–8',   carrier: 'SF Express'},
  IT: { ratePerKg: 2.55, dutyRate: 5.5,  transitDays: '14–18', carrier: 'DHL'       },
  ES: { ratePerKg: 2.55, dutyRate: 5.5,  transitDays: '16–20', carrier: 'DHL'       },
  SA: { ratePerKg: 2.30, dutyRate: 6.0,  transitDays: '6–10',  carrier: 'Aramex'    },
  MY: { ratePerKg: 2.40, dutyRate: 5.0,  transitDays: '5–8',   carrier: 'DHL'       },
  BR: { ratePerKg: 4.20, dutyRate: 16.0, transitDays: '18–24', carrier: 'FedEx'     },
  BD: { ratePerKg: 0.10, dutyRate: 0.0,  transitDays: '1–2',   carrier: 'Local'     },
};

// GET /api/shipping-rates?country=US&weight=100&cartons=10
router.get('/', (req, res) => {
  const { country = 'US', weight, cartons } = req.query;
  const code = country.toUpperCase();
  const data = RATE_TABLE[code];

  if (!data) {
    return res.status(404).json({ error: `No rate data for country code: ${code}` });
  }

  const kg = parseFloat(weight) || 100;
  const freightUsd = parseFloat((data.ratePerKg * kg).toFixed(2));
  const minFreight = parseFloat((freightUsd * 0.90).toFixed(2));
  const maxFreight = parseFloat((freightUsd * 1.15).toFixed(2));

  res.json({
    country:     code,
    weightKg:    kg,
    cartons:     parseInt(cartons) || null,
    ratePerKg:   data.ratePerKg,
    freightUsd,
    minFreight,
    maxFreight,
    dutyRate:    data.dutyRate,
    transitDays: data.transitDays,
    carrier:     data.carrier,
    disclaimer:  'Estimates only. Final rates depend on Incoterms, actual dimensions, and carrier at time of booking.',
  });
});

// GET /api/shipping-rates/countries
router.get('/countries', (_req, res) => {
  const list = Object.entries(RATE_TABLE).map(([code, d]) => ({
    code,
    ratePerKg:   d.ratePerKg,
    dutyRate:    d.dutyRate,
    transitDays: d.transitDays,
  }));
  res.json(list);
});

module.exports = router;
