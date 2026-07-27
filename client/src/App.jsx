import { useState } from 'react';
import SearchBar from './components/SearchBar';
import PlayerCard from './components/PlayerCard';
import MatchSummary from './components/MatchSummary';
import MatchHistory from './components/MatchHistory';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchedName, setSearchedName] = useState('');

  async function handleSearch({ region, name, tag }) {
    setLoading(true);
    setError(null);
    setSearchedName(name);

    try {
      const res = await fetch(`/api/player/${region}/${encodeURIComponent(name)}/${encodeURIComponent(tag)}`);
      if (!res.ok) {
        throw new Error('Joueur introuvable ou erreur serveur.');
      }
      setData(await res.json());
    } catch (err) {
      setError(err.message);
      setData(null);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <h1>Valorant <span>Tracker</span></h1>
      <SearchBar onSearch={handleSearch} loading={loading} />
      <div aria-live="polite">
        {error && <p className="error">{error}</p>}
      </div>
      {data && (
        <>
          <PlayerCard account={data.account} mmr={data.mmr} />
          <MatchSummary matches={data.matches} playerName={searchedName} />
          <MatchHistory matches={data.matches} playerName={searchedName} />
        </>
      )}
    </main>
  );
}

export default App;
