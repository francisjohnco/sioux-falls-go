import { getStore } from '@netlify/blobs';
import { randomToken } from './_shared/auth.mts';
import { sendEmail } from './_shared/send-email.mts';

// Public: estimate requests from /estimates/<trade>. Every request is saved first, then emailed.
// Community Champion in the trade: they get the lead and Francis gets a copy.
// No Champion: the lead goes to Francis, with the Verified listings he can invite to become the partner.

const json = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'Content-Type': 'application/json' } });
const clean = (v: unknown, max: number) => String(v ?? '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max);

export default async (req: Request) => {
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  const b = await req.json().catch(() => ({}));
  if (b.website_url) return json({ ok: true }); // honeypot

  const trade = /^[a-z0-9-]{1,60}$/.test(b.trade || '') ? b.trade : '';
  const lead = {
    trade,
    name: clean(b.name, 80),
    phone: clean(b.phone, 30),
    email: clean(b.email, 120).toLowerCase(),
    neighborhood: clean(b.neighborhood, 80),
    answers: clean(b.answers, 400),
    range: clean(b.range, 40),
    notes: clean(b.notes, 600),
  };
  if (!trade || !lead.name || lead.phone.replace(/\D/g, '').length < 10) {
    return json({ error: 'Please add your name and a 10 digit phone number so a local pro can call you.' }, 400);
  }

  const base = process.env.URL || 'https://siouxfallsgo.com';
  const routing: any = await fetch(`${base}/estimate-routing.json`).then((r) => r.json()).catch(() => ({}));
  const r = routing?.[trade] || { champions: [], verified: [] };
  const champion = r.champions?.[0];

  const id = `${new Date().toISOString().slice(0, 10)}-${randomToken().slice(0, 10)}`;
  const record = { id, ...lead, routedTo: champion ? champion.slug : 'francis', submittedAt: new Date().toISOString(), ip: req.headers.get('x-nf-client-connection-ip') || '' };
  await getStore('estimate-leads').setJSON(id, record);

  const body = [
    `New ${trade.replace(/-/g, ' ')} estimate request from Sioux Falls Go`,
    '',
    `Name: ${lead.name}`, `Phone: ${lead.phone}`, lead.email && `Email: ${lead.email}`, lead.neighborhood && `Area: ${lead.neighborhood}`,
    `What they told us: ${lead.answers}`, `Range they saw: ${lead.range}`, lead.notes && `Notes: ${lead.notes}`,
    '', 'They were told a high-rated local pro will call to confirm the estimate or give a more accurate one.',
  ].filter(Boolean).join('\n');

  const francis = process.env.ESTIMATE_LEADS_TO || process.env.OUTREACH_REPLY_TO;
  if (champion) {
    const acct: any = await getStore('business-accounts').get(champion.slug, { type: 'json' }).catch(() => null);
    if (acct?.email) await sendEmail(acct.email, `New estimate request: ${lead.name}`, body);
    if (francis) await sendEmail(francis, `Lead sent to ${champion.name}${acct?.email ? '' : ' (no account email, call them)'}`, body);
  } else if (francis) {
    const invite = (r.verified || []).map((v: any) => `- ${v.name}`).join('\n');
    await sendEmail(francis, `Estimate lead with no partner yet: ${lead.name}`, `${body}\n\nNo Community Champion in this trade yet.${invite ? `\nVerified listings you could invite to become the partner:\n${invite}` : ''}`);
  }
  return json({ ok: true });
};

export const config = { path: '/api/estimate-lead', rateLimit: { windowLimit: 5, windowSize: 60, aggregateBy: ['ip', 'domain'] } };
