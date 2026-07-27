# Valorant Tracker

Tracker de stats Valorant : recherche d'un joueur par Riot ID (`pseudo#tag`), affichage du rang, du niveau et de l'historique de matchs récents.

## Architecture

- `server/` — backend Node.js/Express qui joue le rôle de proxy vers l'API non-officielle [Henrik-3](https://github.com/Henrik-3/unofficial-valorant-api). La clé API n'est jamais exposée côté client : elle vit uniquement dans `server/.env` (non commité) et est utilisée côté serveur pour appeler Henrik-3.
- `client/` — frontend React (Vite) qui consomme uniquement l'API du backend, jamais directement Henrik-3.

## Pourquoi un proxy backend ?

L'API officielle Riot ne délivre pas de clé personnelle pour les endpoints Valorant (seules les clés de production, soumises à validation, y ont accès). Henrik-3 est une API communautaire qui fournit une clé gratuite sur demande, mais comme toute clé API, elle ne doit jamais être exposée dans du code exécuté côté navigateur — d'où le backend qui centralise les appels et cache la clé via variable d'environnement.

## Lancer le projet

### Backend
```bash
cd server
npm install
cp .env.example .env   # puis renseigner RIOT_API_KEY
npm run dev
```

### Frontend
```bash
cd client
npm install
npm run dev
```
