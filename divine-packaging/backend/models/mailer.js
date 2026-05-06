const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host:   process.env.SMTP_HOST || 'smtp.gmail.com',
  port:   parseInt(process.env.SMTP_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const FROM = `"Divine Quality Packaging" <${process.env.EMAIL_FROM || 'noreply@divinequalitypackaging.com'}>`;
const SALES = process.env.SALES_EMAIL || 'sales@divinequalitypackaging.com';

/* ── Shared HTML wrapper ─────────────────────────────────────────────────── */
function wrap(title, body) {
  return `<!DOCTYPE html><html><body style="font-family:Poppins,Arial,sans-serif;background:#F5F2E6;margin:0;padding:0">
<div style="max-width:600px;margin:32px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.08)">
  <div style="background:linear-gradient(135deg,#0A1C0B,#2C5F2D);padding:28px 36px;border-bottom:4px solid #D96C1E">
    <div style="display:flex;align-items:center;gap:12px">
      <span style="font-size:28px">📦</span>
      <div>
        <p style="color:#fff;font-weight:700;font-size:16px;margin:0">Divine Quality Packaging</p>
        <p style="color:#97BC62;font-size:11px;margin:0;letter-spacing:.06em;text-transform:uppercase">Jatrabari H-5, Dhaka · Bangladesh</p>
      </div>
    </div>
  </div>
  <div style="padding:32px 36px">
    <h1 style="color:#1A3B1B;font-size:22px;margin:0 0 20px;font-family:Georgia,serif">${title}</h1>
    ${body}
  </div>
  <div style="background:#F5F2E6;padding:18px 36px;border-top:1px solid #DDD9CC;font-size:11px;color:#888">
    <p style="margin:0">Divine Quality Packaging · Jatrabari H-5, Dhaka 1204, Bangladesh</p>
    <p style="margin:4px 0 0">📞 +880-1700-000000 · ✉ sales@divinequalitypackaging.com</p>
  </div>
</div></body></html>`;
}

function row(label, value) {
  return `<tr>
    <td style="padding:8px 12px;background:#EEF5E0;font-size:12px;color:#666;font-weight:600;width:35%;border-bottom:1px solid #DDD9CC">${label}</td>
    <td style="padding:8px 12px;font-size:13px;font-weight:700;color:#1A3B1B;border-bottom:1px solid #DDD9CC">${value}</td>
  </tr>`;
}

/* ── Quote confirmation to customer ─────────────────────────────────────── */
async function sendQuoteConfirmationToCustomer(contact, quoteRecord, estimate, product) {
  const html = wrap(
    `Your Quote Request — ${quoteRecord.quote_ref}`,
    `<p style="color:#555;line-height:1.7;margin-bottom:24px">
      Hi <strong>${contact.name}</strong>, thank you for your enquiry. We've received your quote request
      and our sales team will review it and respond within <strong>24 business hours</strong>.
    </p>

    <div style="background:#EEF5E0;border-radius:12px;padding:20px;margin-bottom:20px;border:1px solid #D4E9A8">
      <p style="font-weight:700;color:#2C5F2D;margin:0 0 14px;font-size:14px">📦 Order Summary</p>
      <table style="width:100%;border-collapse:collapse;font-family:Poppins,Arial,sans-serif">
        ${row('Quote Ref', quoteRecord.quote_ref)}
        ${row('Product', product.name || product)}
        ${row('Quantity', parseInt(estimate.minTotal / estimate.unitPrice || 0).toLocaleString() + ' units')}
        ${row('Estimated Unit Price', `USD ${estimate.unitPrice}`)}
        ${row('Estimated Total', `USD ${estimate.minTotal} – ${estimate.maxTotal}`)}
        ${row('Lead Time', estimate.leadTime + ' business days')}
        ${row('Destination', contact.country)}
      </table>
    </div>

    <div style="background:#FEF0E7;border-radius:10px;padding:14px 18px;border:1px solid #F5C89A;margin-bottom:24px;font-size:12px;color:#8B3A00">
      ⚠️ This estimate is indicative. Final pricing will be confirmed by our sales team after reviewing your specifications.
    </div>

    <p style="font-size:13px;color:#555;margin-bottom:8px">For any questions, contact us directly:</p>
    <p style="font-size:13px;font-weight:600;color:#2C5F2D">✉ sales@divinequalitypackaging.com</p>
    <p style="font-size:13px;font-weight:600;color:#2C5F2D">💬 WhatsApp: +880-1700-000000</p>`
  );

  return transporter.sendMail({
    from: FROM,
    to:   contact.email,
    subject: `[DQP] Quote Request Received — ${quoteRecord.quote_ref}`,
    html,
  });
}

/* ── Quote alert to sales team ───────────────────────────────────────────── */
async function sendQuoteAlertToSales(contact, quoteRecord, estimate, product, dimensions, quantity, printing, extras) {
  const html = wrap(
    `New Quote Request — ${quoteRecord.quote_ref}`,
    `<div style="background:#EEF5E0;border-radius:12px;padding:20px;margin-bottom:20px;border:1px solid #D4E9A8">
      <p style="font-weight:700;color:#2C5F2D;margin:0 0 14px;font-size:14px">👤 Customer Information</p>
      <table style="width:100%;border-collapse:collapse;font-family:Poppins,Arial,sans-serif">
        ${row('Name', contact.name)}
        ${row('Company', contact.company || '—')}
        ${row('Email', contact.email)}
        ${row('Phone', contact.phone || '—')}
        ${row('Country', contact.country)}
      </table>
    </div>

    <div style="background:#F0F8FF;border-radius:12px;padding:20px;margin-bottom:20px;border:1px solid #C8D8FF">
      <p style="font-weight:700;color:#1A3B1B;margin:0 0 14px;font-size:14px">📦 Order Specifications</p>
      <table style="width:100%;border-collapse:collapse;font-family:Poppins,Arial,sans-serif">
        ${row('Product', product.name || product)}
        ${row('Dimensions', `L${dimensions.l} × W${dimensions.w} × H${dimensions.h} cm`)}
        ${row('Quantity', parseInt(quantity).toLocaleString() + ' units')}
        ${row('Printing', printing)}
        ${row('Add-ons', extras.length ? extras.join(', ') : 'None')}
        ${row('Est. Unit Price', `USD ${estimate.unitPrice}`)}
        ${row('Est. Total Range', `USD ${estimate.minTotal} – ${estimate.maxTotal}`)}
        ${row('Lead Time', estimate.leadTime + ' days')}
        ${row('Discount Applied', estimate.discountPct + '%')}
      </table>
    </div>

    <p style="text-align:center">
      <a href="mailto:${contact.email}?subject=Re: Quote ${quoteRecord.quote_ref}"
         style="background:#D96C1E;color:#fff;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700;font-size:14px">
        Reply to Customer →
      </a>
    </p>`
  );

  return transporter.sendMail({
    from: FROM,
    to:   SALES,
    subject: `[DQP New Quote] ${quoteRecord.quote_ref} — ${contact.name} (${contact.country})`,
    html,
  });
}

/* ── Contact form alert to sales ─────────────────────────────────────────── */
async function sendContactAlertToSales({ name, company, email, phone, subject, message, inquiry }) {
  const html = wrap(
    `New Contact Message`,
    `<div style="background:#EEF5E0;border-radius:12px;padding:20px;margin-bottom:20px;border:1px solid #D4E9A8">
      <table style="width:100%;border-collapse:collapse">
        ${row('Name',    name)}
        ${row('Company', company || '—')}
        ${row('Email',   email)}
        ${row('Phone',   phone || '—')}
        ${row('Inquiry', inquiry)}
        ${row('Subject', subject || '—')}
      </table>
    </div>
    <div style="background:#F5F2E6;border-radius:10px;padding:18px;border:1px solid #DDD9CC;font-size:14px;color:#333;line-height:1.7">
      ${message.replace(/\n/g, '<br>')}
    </div>
    <p style="margin-top:20px;text-align:center">
      <a href="mailto:${email}?subject=Re: ${subject || 'Your Enquiry'}"
         style="background:#2C5F2D;color:#fff;padding:12px 28px;border-radius:10px;text-decoration:none;font-weight:700;font-size:14px">
        Reply →
      </a>
    </p>`
  );

  return transporter.sendMail({
    from: FROM,
    to:   SALES,
    replyTo: email,
    subject: `[DQP Contact] ${inquiry} — ${name}`,
    html,
  });
}

module.exports = {
  sendQuoteConfirmationToCustomer,
  sendQuoteAlertToSales,
  sendContactAlertToSales,
};
