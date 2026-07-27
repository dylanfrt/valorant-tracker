export default function MatchSummary({ matches, playerName }) {
  if (!matches || matches.length === 0) return null;

  let wins = 0;
  let kills = 0;
  let deaths = 0;
  let assists = 0;
  let score = 0;
  let counted = 0;

  for (const match of matches) {
    const me = match.players?.find(
      (p) => p.name?.toLowerCase() === playerName?.toLowerCase()
    );
    if (!me) continue;

    const myTeam = match.teams?.find((t) => t.team_id === me.team_id);
    if (myTeam?.won) wins += 1;
    kills += me.stats.kills;
    deaths += me.stats.deaths;
    assists += me.stats.assists;
    score += me.stats.score;
    counted += 1;
  }

  if (counted === 0) return null;

  const winrate = Math.round((wins / counted) * 100);

  return (
    <div className="match-summary">
      <div className="stat-tile">
        <span className="stat-value">{counted}</span>
        <span className="stat-label">Games</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">{wins}V - {counted - wins}D</span>
        <span className="stat-label">Bilan</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">{winrate}%</span>
        <span className="stat-label">Winrate</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">
          {(kills / counted).toFixed(1)}/{(deaths / counted).toFixed(1)}/{(assists / counted).toFixed(1)}
        </span>
        <span className="stat-label">K/D/A moyen</span>
      </div>
      <div className="stat-tile">
        <span className="stat-value">{Math.round(score / counted)}</span>
        <span className="stat-label">Score moyen</span>
      </div>
    </div>
  );
}
