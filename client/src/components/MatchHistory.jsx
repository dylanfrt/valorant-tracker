import { useState } from 'react';

const PAGE_SIZE = 6;

export default function MatchHistory({ matches, playerName }) {
  const [page, setPage] = useState(0);

  if (!matches || matches.length === 0) return <p>Aucun match récent.</p>;

  const totalPages = Math.ceil(matches.length / PAGE_SIZE);
  const start = page * PAGE_SIZE;
  const pageMatches = matches.slice(start, start + PAGE_SIZE);

  return (
    <>
      <table className="match-history">
        <thead>
          <tr>
            <th>Date</th>
            <th>Résultat</th>
            <th>Agent</th>
            <th>K/D/A</th>
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {pageMatches.map((match) => {
            const me = match.players?.find(
              (p) => p.name?.toLowerCase() === playerName?.toLowerCase()
            );
            if (!me) return null;

            const myTeam = match.teams?.find((t) => t.team_id === me.team_id);
            const won = myTeam?.won;
            const date = new Date(match.metadata.started_at).toLocaleDateString('fr-FR', {
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            });

            return (
              <tr key={match.metadata.match_id}>
                <td>{date}</td>
                <td className={won ? 'win' : 'loss'}>{won ? 'Victoire' : 'Défaite'}</td>
                <td>{me.agent?.name}</td>
                <td>{me.stats.kills}/{me.stats.deaths}/{me.stats.assists}</td>
                <td>{me.stats.score}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {totalPages > 1 && (
        <div className="pagination">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
          >
            Précédent
          </button>
          <span>Page {page + 1} / {totalPages}</span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
          >
            Suivant
          </button>
        </div>
      )}
    </>
  );
}
