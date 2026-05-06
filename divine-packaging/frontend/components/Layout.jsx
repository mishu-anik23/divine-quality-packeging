import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from 'react-hot-toast';

export default function Layout({ children, title = '', description = '' }) {
  const siteTitle = title
    ? `${title} | Divine Quality Packaging`
    : 'Divine Quality Packaging — Corrugated & Eco Packaging, Dhaka';

  const metaDesc = description ||
    'Full-service corrugated, eco-friendly, and biodegradable packaging manufacturer in Jatrabari, Dhaka. Thermal printing, custom die-cut, export-ready. Quote in minutes.';

  return (
    <>
      <Head>
        <title>{siteTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content={siteTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="website" />
        <meta name="keywords" content="corrugated packaging Bangladesh, eco friendly boxes Dhaka, thermal printing cardboard, biodegradable packaging manufacturer, packaging export Bangladesh" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      </Head>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: 'Poppins, sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#2C5F2D', secondary: '#fff' } },
          error:   { iconTheme: { primary: '#D96C1E', secondary: '#fff' } },
        }}
      />

      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </>
  );
}
