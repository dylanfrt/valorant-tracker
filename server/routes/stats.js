import { Router } from 'express';
import { getAccount, getMMR, getMatches } from '../services/riotApi.js';

const router = Router();
const VALID_REGIONS = new Set(['eu', 'na', 'kr', 'ap', 'latam', 'br']);
const RIOT_ID_PATTERN = /^[\w ]{1,16}$/;
const TAG_PATTERN = /^[\w]{1,8}$/;

router.get('/player/:region/:name/:tag', async (req, res) => {
  const { region, name, tag } = req.params;

  if (!VALID_REGIONS.has(region)) {
    return res.status(400).json({ error: 'Invalid region' });
  }
  if (!RIOT_ID_PATTERN.test(name) || !TAG_PATTERN.test(tag)) {
    return res.status(400).json({ error: 'Invalid Riot ID' });
  }

  try {
    const [account, mmr, matches] = await Promise.all([
      getAccount(name, tag),
      getMMR(region, name, tag),
      getMatches(region, name, tag),
    ]);

    res.json({ account, mmr, matches });
  } catch (err) {
    const status = err.status && err.status < 500 ? err.status : 502;
    res.status(status).json({ error: 'Failed to fetch player data' });
  }
});

export default router;
