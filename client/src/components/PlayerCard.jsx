export default function PlayerCard({ account, mmr }) {
  if (!account) return null;

  const currentTier = mmr?.current_data?.currenttierpatched ?? 'Non classé';
  const rr = mmr?.current_data?.ranking_in_tier;

  return (
    <div className="player-card">
      <img src={account.card?.small} alt="" width={64} height={64} />
      <div>
        <h2>{account.name}#{account.tag}</h2>
        <p>Niveau {account.account_level}</p>
        <p>{currentTier}{typeof rr === 'number' ? ` — ${rr} RR` : ''}</p>
      </div>
    </div>
  );
}
