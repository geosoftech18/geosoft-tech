import { NextResponse } from 'next/server';
import mailjet from 'node-mailjet';

const mailjetUid = process.env.MAILJET_UID;
const mailjetPwd = process.env.MAILJET_PWD;
const teamEmail = process.env.SOLAR_DEMO_RECIPIENT || 'amarkorde18@gmail.com';

const mailjetConn =
  mailjetUid && mailjetPwd ? mailjet.apiConnect(mailjetUid, mailjetPwd) : null;

type LeadRequest = {
  name?: string;
  email?: string;
  phone?: string;
  pageUrl?: string;
  pagePath?: string;
  pageTitle?: string;
  pageSource?: string;
  referrer?: string;
  serviceName?: string;
};

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function clean(value: unknown) {
  return typeof value === 'string' ? value.trim() : '';
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as LeadRequest;
    const name = clean(body.name);
    const email = clean(body.email).toLowerCase();
    const phone = clean(body.phone);
    const pageUrl = clean(body.pageUrl).slice(0, 500);
    const pagePath = clean(body.pagePath).slice(0, 300);
    const pageTitle = clean(body.pageTitle).slice(0, 300);
    const pageSource = clean(body.pageSource).slice(0, 400) || pagePath || 'Unknown page';
    const referrer = clean(body.referrer).slice(0, 500);
    const serviceName = clean(body.serviceName).slice(0, 200) || 'Website enquiry';

    if (!name || !email || !phone) {
      return NextResponse.json(
        { success: false, message: 'Please complete all required fields.' },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    if (!/^\+?\d[\d\s-]{6,18}\d$/.test(phone)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    if (!mailjetConn) {
      console.error('Mailjet is not configured for Solar lead submissions.');
      return NextResponse.json(
        {
          success: false,
          message: 'Email service is temporarily unavailable. Please try again later.',
        },
        { status: 503 }
      );
    }

    const safe = {
      name: escapeHtml(name),
      email: escapeHtml(email),
      phone: escapeHtml(phone),
      pageUrl: escapeHtml(pageUrl || 'Not provided'),
      pagePath: escapeHtml(pagePath || 'Not provided'),
      pageTitle: escapeHtml(pageTitle || 'Not provided'),
      pageSource: escapeHtml(pageSource),
      referrer: escapeHtml(referrer || 'Direct / not provided'),
      serviceName: escapeHtml(serviceName),
    };

    const teamEmailHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#172033">
        <div style="padding:28px;background:linear-gradient(135deg,#f97316,#f59e0b);color:#fff">
          <h1 style="margin:0;font-size:24px">New Website Lead</h1>
          <p style="margin:8px 0 0;opacity:0.9">Popup form submission</p>
        </div>
        <div style="padding:28px;background:#fff">
          <h2 style="margin-top:0;color:#c2410c">Contact details</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;font-weight:bold">Name</td><td>${safe.name}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Email</td><td><a href="mailto:${safe.email}">${safe.email}</a></td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Phone</td><td><a href="tel:${safe.phone}">${safe.phone}</a></td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Service</td><td>${safe.serviceName}</td></tr>
          </table>
          <h2 style="margin:24px 0 8px;color:#c2410c">Page source</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;font-weight:bold">Page source</td><td>${safe.pageSource}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Page path</td><td>${safe.pagePath}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Page title</td><td>${safe.pageTitle}</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Page URL</td><td>${
              pageUrl
                ? `<a href="${safe.pageUrl}">${safe.pageUrl}</a>`
                : 'Not provided'
            }</td></tr>
            <tr><td style="padding:8px 0;font-weight:bold">Referrer</td><td>${safe.referrer}</td></tr>
          </table>
        </div>
      </div>
    `;

    const confirmationEmailHtml = `
      <div style="font-family:Arial,sans-serif;max-width:640px;margin:0 auto;color:#172033">
        <div style="padding:30px;text-align:center;background:linear-gradient(135deg,#0f172a,#1e293b);color:#fff">
          <h1 style="margin:0;font-size:26px">Thanks for reaching out</h1>
        </div>
        <div style="padding:30px;background:#fff">
          <h2 style="color:#c2410c">Hello ${safe.name},</h2>
          <p style="font-size:16px;line-height:1.7">
            Thank you for your interest in GEO Softech.
            Our team has received your details and will contact you shortly.
          </p>
          <div style="margin:24px 0;padding:18px;background:#fff7ed;border:1px solid #fed7aa;border-radius:8px">
            <strong>What happens next:</strong>
            <ul style="line-height:1.8;margin-bottom:0">
              <li>A short discovery call about your requirements</li>
              <li>A personalised walkthrough if it fits</li>
              <li>Answers from our team on the next steps</li>
            </ul>
          </div>
          <p style="font-size:15px;line-height:1.7">
            Need help sooner? Call
            <a href="tel:+917776085112" style="color:#ea580c">+91 77760 85112</a>
            or email
            <a href="mailto:info@geosoftech.com" style="color:#ea580c">info@geosoftech.com</a>.
          </p>
          <p style="margin-top:28px">Regards,<br><strong>GEO Softech Team</strong></p>
        </div>
      </div>
    `;

    const response = await mailjetConn.post('send', { version: 'v3.1' }).request({
      Messages: [
        {
          From: {
            Email: 'info@geosoftech.com',
            Name: 'GEO Softech Website',
          },
          To: [{ Email: teamEmail, Name: 'GEO Softech Team' }],
          ReplyTo: { Email: email, Name: name },
          Subject: `Website lead: ${name} — ${serviceName} — ${pageSource}`,
          HTMLPart: teamEmailHtml,
        },
        {
          From: {
            Email: 'info@geosoftech.com',
            Name: 'GEO Softech Team',
          },
          To: [{ Email: email, Name: name }],
          Subject: 'We received your GEO Softech enquiry',
          HTMLPart: confirmationEmailHtml,
        },
      ],
    });

    const statuses = (response.body as { Messages?: Array<{ Status?: string }> })?.Messages;
    const bothSent =
      statuses?.length === 2 && statuses.every((result) => result.Status === 'success');

    if (!bothSent) {
      console.error('Solar lead email delivery failed:', response.body);
      return NextResponse.json(
        {
          success: false,
          message: 'We could not send the confirmation email. Please try again.',
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Lead received and confirmation email sent.',
    });
  } catch (error) {
    console.error('Solar lead submission failed:', error);
    return NextResponse.json(
      {
        success: false,
        message: 'Unable to submit your details. Please try again.',
      },
      { status: 500 }
    );
  }
}
