export default function MatchHistory({ matches, playerName }) {
  if (!matches || matches.length === 0) return <p>Aucun match récent.</p>;

  return (
    <table className="match-history">
      <thead>
        <tr>
          <th>Résultat</th>
          <th>Agent</th>
          <th>K/D/A</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {matches.map((match) => {
          const me = match.players?.all_players?.find(
            (p) => p.name?.toLowerCase() === playerName?.toLowerCase()
          );
          if (!me) return null;

          const myTeam = match.teams?.[me.team?.toLowerCase()];
          const won = myTeam?.has_won;

          return (
            <tr key={match.metadata.matchid}>
              <td className={won ? 'win' : 'loss'}>{won ? 'Victoire' : 'Défaite'}</td>
              <td>{me.character}</td>
              <td>{me.stats.kills}/{me.stats.deaths}/{me.stats.assists}</td>
              <td>{me.stats.score}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
