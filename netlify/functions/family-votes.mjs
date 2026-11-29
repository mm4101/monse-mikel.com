// Shared votes for the family itinerary page (/voyage).
// GET  /api/family-votes -> { pollId: { voterName: value } }
// POST /api/family-votes { voter, poll, value } -> stores that person's vote
//      for that poll and returns all votes.
// value is either a list of option ids (pick one / pick several polls)
// or an object { optionId: 1 | -1 } (plus / minus polls).
// Storage: Netlify Blobs, store "family-votes", one key per poll.

import { getStore } from '@netlify/blobs';

// Keep in sync with VOTERS in voyage.js
const VOTERS = ['Yannick', 'Sarah', 'Lea Marie', 'Mikel', 'Papa', 'Mamo', 'Simon', 'Catherine', 'Emmanuel'];
const ID = /^[a-z0-9-]{2,40}$/;
const json = (data) => Response.json(data, { headers: { 'cache-control': 'no-store' } });

function cleanValue(value) {
  if (Array.isArray(value)) {
    const list = value.filter(v => typeof v === 'string' && ID.test(v));
    return list.length === value.length && list.length <= 12 ? list : null;
  }
  if (value && typeof value === 'object') {
    const keys = Object.keys(value);
    if (keys.length > 20) return null;
    const out = {};
    for (const k of keys) {
      if (!ID.test(k) || (value[k] !== 1 && value[k] !== -1)) return null;
      out[k] = value[k];
    }
    return out;
  }
  return null;
}

async function readAll(store) {
  const { blobs } = await store.list();
  const all = {};
  await Promise.all(blobs.map(async ({ key }) => {
    all[key] = (await store.get(key, { type: 'json' })) || {};
  }));
  return all;
}

export default async (req) => {
  const store = getStore({ name: 'family-votes', consistency: 'strong' });

  if (req.method === 'GET') return json(await readAll(store));

  if (req.method === 'POST') {
    let body;
    try {
      body = await req.json();
    } catch {
      return new Response('Bad request', { status: 400 });
    }
    const { voter, poll } = body || {};
    const value = cleanValue(body && body.value);
    if (!VOTERS.includes(voter) || typeof poll !== 'string' || !ID.test(poll) || value === null) {
      return new Response('Bad request', { status: 400 });
    }
    const current = (await store.get(poll, { type: 'json' })) || {};
    const empty = Array.isArray(value) ? value.length === 0 : Object.keys(value).length === 0;
    if (empty) delete current[voter]; else current[voter] = value;
    await store.setJSON(poll, current);
    return json(await readAll(store));
  }

  return new Response('Method not allowed', { status: 405 });
};

export const config = { path: '/api/family-votes' };
