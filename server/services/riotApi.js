const BASE_URL = 'https://api.henrikdev.xyz/valorant';

const cache = new Map();
const CACHE_TTL_MS = 60_000;

function getCached(key) {
  const entry = cache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    cache.delete(key);
    return null;
  }
  return entry.data;
}

function setCached(key, data) {
  cache.set(key, { data, timestamp: Date.now() });
}

async function callHenrik(path) {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: { Authorization: process.env.RIOT_API_KEY },
  });

  if (!response.ok) {
    const error = new Error(`Henrik API error: ${response.status}`);
    error.status = response.status;
    throw error;
  }

  const json = await response.json();
  return json.data;
}

export async function getAccount(name, tag) {
  const key = `account:${name}:${tag}`;
  const cached = getCached(key);
  if (cached) return cached;

  const data = await callHenrik(`/v1/account/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`);
  setCached(key, data);
  return data;
}

export async function getMMR(region, name, tag) {
  const key = `mmr:${region}:${name}:${tag}`;
  const cached = getCached(key);
  if (cached) return cached;

  const data = await callHenrik(`/v2/mmr/${region}/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`);
  setCached(key, data);
  return data;
}

const MATCH_PAGE_SIZE = 10;
const PLATFORM = 'pc';

export async function getMatches(region, name, tag, totalWanted = 20) {
  const key = `matches:${region}:${name}:${tag}:${totalWanted}`;
  const cached = getCached(key);
  if (cached) return cached;

  const pages = Math.ceil(totalWanted / MATCH_PAGE_SIZE);
  const allMatches = [];

  for (let i = 0; i < pages; i++) {
    const start = i * MATCH_PAGE_SIZE;
    const path = `/v4/matches/${region}/${PLATFORM}/${encodeURIComponent(name)}/${encodeURIComponent(tag)}?size=${MATCH_PAGE_SIZE}&start=${start}`;
    const data = await callHenrik(path);
    if (!data || data.length === 0) break;
    allMatches.push(...data);
    if (data.length < MATCH_PAGE_SIZE) break;
  }

  const matches = allMatches.slice(0, totalWanted);
  setCached(key, matches);
  return matches;
}
