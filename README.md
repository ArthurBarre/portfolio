# Arthur Barré — Portfolio

Portfolio personnel de **Arthur Barré**, développeur fullstack basé à Marseille.
Direction artistique inspirée de teenage.engineering : trait noir, grille rigide, accent orange.

## 🛠️ Stack

- **Vite + React + TypeScript** — frontend SPA
- **Tailwind CSS** — styling utilitaire
- **Framer Motion** — animations
- **react-i18next** — bilingue FR / EN
- **React Router v6** — routing public + admin
- **Supabase** — Postgres (table `projects`) + Auth + Storage (bucket `projects`)
- **Nginx** dans Docker pour servir le build
- **Caddy** comme reverse proxy + HTTPS automatique
- Hébergé sur ton **VPS** via Docker Compose

## 📁 Structure

```
.
├── src/
│   ├── components/      ← Topbar, Nav, Hero, About, Work, Process, Contact, Footer
│   ├── pages/
│   │   ├── Home.tsx
│   │   └── admin/       ← Login, Dashboard, ProjectForm, RequireAuth
│   ├── hooks/           ← useAuth, useProjects
│   ├── lib/             ← supabase.ts, i18n.ts
│   ├── locales/         ← en.json, fr.json
│   ├── types/           ← project.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── supabase/
│   └── schema.sql       ← À exécuter dans Supabase SQL Editor
├── Dockerfile
├── docker-compose.yml
├── Caddyfile
├── nginx.conf
└── README.md
```

## 🚀 Démarrage local

### 1. Créer le projet Supabase

1. Va sur https://supabase.com → New project
2. Récupère ta `Project URL` et ta `anon public key` dans **Project Settings → API**
3. Ouvre l'**SQL Editor** et exécute le contenu de `supabase/schema.sql`. Cela va :
   - créer la table `projects`
   - activer les RLS policies (lecture publique, écriture admin)
   - créer le bucket Storage `projects`
   - insérer les 5 projets initiaux
4. Crée ton compte admin dans **Authentication → Users → Add user** (email + password). C'est ce compte qui te connectera à `/admin/login`.

### 2. Setup local

```bash
cp .env.example .env
# édite .env avec tes valeurs Supabase

npm install
npm run dev
```

→ Le site est sur http://localhost:5173
→ L'admin est sur http://localhost:5173/admin/login

## 🐳 Déploiement VPS

Sur ton VPS (Ubuntu/Debian, avec Docker installé) :

```bash
# 1. Cloner le repo
git clone https://github.com/arthurbarre/portfolio.git
cd portfolio

# 2. Créer le .env
cat > .env <<EOF
VITE_SUPABASE_URL=https://xxxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
EOF

# 3. Adapter Caddyfile (mettre ton vrai domaine à la place de arthurbarre.fr)
nano Caddyfile

# 4. Lancer
docker compose up -d --build

# 5. Vérifier
docker compose logs -f
```

Caddy va automatiquement obtenir un certificat Let's Encrypt et servir ton site en HTTPS.

### Mises à jour

```bash
git pull
docker compose up -d --build
```

## 🔐 Sécurité

- La clé `VITE_SUPABASE_ANON_KEY` est **publique** par design — elle est exposée côté client
- La sécurité est assurée côté Supabase par les **Row Level Security policies** :
  - **Lecture publique** : seuls les projets `published = true` sont visibles
  - **Écriture** : réservée aux utilisateurs authentifiés (toi)
- L'admin Supabase doit être créé manuellement dans le dashboard Supabase, pas d'inscription publique

## ✏️ Ajouter / éditer un projet

1. Va sur `/admin/login` et connecte-toi
2. Dashboard → **+ NEW PROJECT** ou **EDIT** sur un projet existant
3. Upload de cover via Supabase Storage en un clic
4. Switch FR/EN sur la description
5. Toggle published / draft
6. Save → c'est en ligne

## 📝 Routes

| Route | Description |
|---|---|
| `/` | Portfolio public |
| `/admin/login` | Login admin |
| `/admin` | Dashboard projets |
| `/admin/projects/new` | Créer un projet |
| `/admin/projects/:id` | Éditer un projet |

## 📄 License

MIT — fais-en ce que tu veux.
