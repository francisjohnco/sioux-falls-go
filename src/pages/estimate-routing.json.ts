import { getCollection } from 'astro:content';
import { TRADES } from '../lib/estimates';

// Who gets each estimate request. Read by netlify/functions/estimate-lead.mts.
// Community Champion listings get the lead. Verified listings are named so Francis can invite them.
export async function GET() {
  const biz = await getCollection('businesses');
  const out: Record<string, { champions: { slug: string; name: string }[]; verified: { slug: string; name: string }[] }> = {};
  for (const t of TRADES) {
    const inCat = biz.filter((b) => b.data.category.id === t.category);
    out[t.slug] = {
      champions: inCat.filter((b) => b.data.partnershipTier === 'community-champion').map((b) => ({ slug: b.id, name: b.data.name })),
      verified: inCat.filter((b) => b.data.partnershipTier !== 'community-champion' && b.data.verifiedAt).map((b) => ({ slug: b.id, name: b.data.name })),
    };
  }
  return new Response(JSON.stringify(out), { headers: { 'Content-Type': 'application/json' } });
}
