import '../styles/globals.css';
import { useEffect } from 'react';
import { fetchExchangeRates } from '../lib/api';
import { useCurrencyStore } from '../lib/store';

export default function App({ Component, pageProps }) {
  const setRates = useCurrencyStore((s) => s.setRates);

  useEffect(() => {
    // Load live exchange rates on mount
    fetchExchangeRates()
      .then((data) => { if (data?.rates) setRates(data.rates); })
      .catch(() => {/* silently use defaults */});
  }, []);

  return <Component {...pageProps} />;
}
