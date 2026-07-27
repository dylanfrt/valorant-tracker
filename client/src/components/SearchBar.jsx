import { useState } from 'react';

const REGIONS = ['eu', 'na', 'kr', 'ap', 'latam', 'br'];

export default function SearchBar({ onSearch, loading }) {
  const [riotId, setRiotId] = useState('');
  const [region, setRegion] = useState('eu');

  function handleSubmit(e) {
    e.preventDefault();
    const [name, tag] = riotId.split('#');
    if (!name || !tag) return;
    onSearch({ region, name: name.trim(), tag: tag.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="search-bar">
      <label htmlFor="riot-id">Riot ID</label>
      <input
        id="riot-id"
        type="text"
        placeholder="pseudo#tag"
        value={riotId}
        onChange={(e) => setRiotId(e.target.value)}
        autoComplete="off"
        required
      />
      <label htmlFor="region">Région</label>
      <select id="region" value={region} onChange={(e) => setRegion(e.target.value)}>
        {REGIONS.map((r) => (
          <option key={r} value={r}>{r.toUpperCase()}</option>
        ))}
      </select>
      <button type="submit" disabled={loading}>
        {loading ? 'Recherche...' : 'Rechercher'}
      </button>
    </form>
  );
}
