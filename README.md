# Mini-SOC Plateforme Temps Réel

Une application web permettant de centraliser, traiter et visualiser en temps réel les événements de sécurité.

## Architecture & Technologies
- **Backend**: NestJS, PostgreSQL, Prisma, Socket.io
- **Frontend**: React.js (Vite), TailwindCSS, Recharts
- **Simulateur**: Script Python (`simulator/generate_logs.py`)
- **Infrastructure**: Docker Compose (PostgreSQL)

## Déploiement Local

### 1. Prérequis
- Docker & Docker Compose
- Node.js (v20+)
- Python 3

### 2. Base de données
```bash
docker compose up -d
```

### 3. Backend
```bash
cd backend
npm install
npx prisma db push
npm run start:dev
```
*(Le backend tournera sur le port 3000)*

### 4. Frontend
```bash
cd frontend
npm install
npm run dev
```
*(Le frontend tournera sur le port 5173)*

### 5. Simulateur
Pour générer des logs réseaux mockés:
```bash
python simulator/generate_logs.py
```

## Fonctionnalités
- **Sécurité by Design**: JWT via Cookies HttpOnly, Helmet (CSP, etc.), Rate limiting.
- **Ingestion Temps Réel**: Webhook dans le backend diffusant via WebSocket.
- **Tableau de Bord**: Graphiques de volumes et sévérités sur 24h.
- **Ticketing**: Changement de statut des alertes.

## Identifiants de test
Ajoutez manuellement un utilisateur dans la base de données (table `User`) avec un mot de passe hashé par `bcrypt` ou via un script seed (non fourni par défaut).
