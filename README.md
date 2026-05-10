# Health Doc Chat

Une application de chat RAG (Retrieval-Augmented Generation) spécialisée en santé au travail. Uploadez vos documents PDF (fiches de sécurité, procédures RH, rapports médicaux...) et posez vos questions en langage naturel : l'IA répond en s'appuyant exclusivement sur vos documents et cite ses sources.

---

## Architecture

```
health-doc-chat/
├── client/          # Frontend React + Vite
└── server/          # Backend Express + Prisma
```

Le projet suit une architecture **full-stack découplée** :

- Le **client** (React) communique avec le serveur via une API REST.
- Le **serveur** (Express) orchestre l'ingestion des PDFs, la génération d'embeddings et la recherche vectorielle.
- La **base de données** (PostgreSQL + pgvector) stocke les documents, leurs chunks vectorisés et l'historique des conversations.

### Flux RAG

```
PDF uploadé
    │
    ▼
Extraction du texte (pdf-parse)
    │
    ▼
Découpage en chunks
    │
    ▼
Embeddings via OpenAI text-embedding-3-small
    │
    ▼
Stockage dans PostgreSQL (pgvector)

─────────────────────────────

Question utilisateur
    │
    ▼
Embedding de la question
    │
    ▼
Recherche par similarité cosinus (pgvector)  →  Top 5 chunks
    │
    ▼
Prompt enrichi + historique de conversation
    │
    ▼
Réponse via GPT-4o-mini  →  Interface chat
```

---

## Stack technique

### Frontend (`client/`)

| Technologie                     | Rôle                                 |
| ------------------------------- | ------------------------------------ |
| **React 19**                    | UI déclarative                       |
| **Vite 8**                      | Bundler & dev server                 |
| **TypeScript**                  | Typage statique                      |
| **Tailwind CSS v4**             | Styles utilitaires                   |
| **MUI (Material UI v9)**        | Composants UI                        |
| **TanStack Query v5**           | Gestion des états serveur / cache    |
| **React Router v7**             | Routing côté client                  |
| **React Hook Form**             | Gestion des formulaires              |
| **@uiw/react-markdown-preview** | Rendu Markdown des réponses IA       |
| **Storybook 10**                | Documentation et test des composants |

### Backend (`server/`)

| Technologie                  | Rôle                                                         |
| ---------------------------- | ------------------------------------------------------------ |
| **Node.js + Express 5**      | Serveur HTTP                                                 |
| **TypeScript**               | Typage statique                                              |
| **Prisma 7**                 | ORM + migrations                                             |
| **PostgreSQL 16 + pgvector** | Stockage relationnel + vecteurs                              |
| **OpenAI SDK**               | Embeddings (`text-embedding-3-small`) & chat (`gpt-4o-mini`) |
| **pdf-parse**                | Extraction de texte depuis les PDFs                          |
| **Multer**                   | Upload de fichiers multipart                                 |
| **Docker / Docker Compose**  | Base de données en local                                     |

---

## Prérequis

- **Node.js** >= 20
- **Docker** & **Docker Compose**
- Une clé API **OpenAI**

---

## Lancer le projet en local

### 1. Cloner le dépôt

```bash
git clone <url-du-repo>
cd health-doc-chat
```

### 2. Démarrer la base de données

```bash
cd server
docker compose up -d
```

Cela démarre un conteneur PostgreSQL 16 avec l'extension **pgvector** sur le port `5432`.

> La configuration Docker complète est décrite dans la section [Configuration Docker](#configuration-docker) ci-dessous.

### 3. Configurer et lancer le serveur

```bash
cd server
```

Créer le fichier `.env` à la racine de `server/` :

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/health_pdf_app"
OPENAI_API_KEY="sk-..."
PORT=3000
```

Installer les dépendances :

```bash
npm install
```

#### Initialiser et générer la base de données Prisma

Si c'est la première fois que vous lancez le projet, appliquez les migrations et générez le client Prisma :

```bash
# Applique les migrations SQL et génère le client Prisma
npx prisma migrate dev

# Si vous voulez uniquement régénérer le client (après un pull par exemple)
npx prisma generate
```

> **Note :** Le client Prisma est généré dans `server/generated/prisma/` (chemin personnalisé défini dans le `schema.prisma`). Il doit être regénéré après toute modification du schéma.

En cas de modifications du schéma `prisma/schema.prisma`, créez une nouvelle migration :

```bash
npx prisma migrate dev --name nom_de_la_migration
```

Pour inspecter la base via une interface graphique :

```bash
npx prisma studio
```

Démarrer le serveur en mode développement :

```bash
npm run dev
```

Le serveur écoute sur `http://localhost:3000`.

### 4. Configurer et lancer le client

```bash
cd client
```

Créer le fichier `.env` à la racine de `client/` :

```env
VITE_API_URL=http://localhost:3000
```

Installer les dépendances et démarrer :

```bash
npm install
npm run dev
```

L'application est accessible sur `http://localhost:5173`.

---

## Configuration Docker

Le fichier `server/docker-compose.yml` démarre une instance PostgreSQL 16 avec l'extension **pgvector** préinstallée :

```yaml
services:
  db:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: health_pdf_app
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

| Paramètre          | Valeur                        |
| ------------------ | ----------------------------- |
| Image              | `pgvector/pgvector:pg16`      |
| Utilisateur        | `postgres`                    |
| Mot de passe       | `postgres`                    |
| Base de données    | `health_pdf_app`              |
| Port exposé        | `5432`                        |
| Données persistées | Volume Docker `postgres_data` |

Commandes utiles :

```bash
# Démarrer le conteneur en arrière-plan
docker compose up -d

# Arrêter le conteneur
docker compose down

# Supprimer le conteneur et les données
docker compose down -v

# Voir les logs de la DB
docker compose logs -f db
```

---

## API REST

| Méthode  | Endpoint                         | Description                                           |
| -------- | -------------------------------- | ----------------------------------------------------- |
| `POST`   | `/api/v1/documents/upload`       | Upload d'un PDF (multipart/form-data, champ `file`)   |
| `GET`    | `/api/v1/documents`              | Liste tous les documents                              |
| `DELETE` | `/api/v1/documents/:id`          | Supprime un document et ses chunks                    |
| `POST`   | `/api/v1/chat`                   | Envoie une question, retourne la réponse IA + sources |
| `GET`    | `/api/v1/chat/conversations`     | Liste toutes les conversations                        |
| `GET`    | `/api/v1/chat/conversations/:id` | Récupère les messages d'une conversation              |

---

## Modèle de données

```prisma
Document     — fichier PDF indexé (nom, taille, date)
  └── Chunk  — fragment de texte + vecteur 1536 dimensions

Conversation — session de chat
  └── Message — échange utilisateur / assistant (role: USER | ASSISTANT)
```

---

## Storybook

Pour explorer et développer les composants UI en isolation :

```bash
cd client
npm run storybook
```

Accessible sur `http://localhost:6006`.

---

## Scripts disponibles

### Serveur

```bash
npm run dev      # Démarre en mode watch (nodemon + tsx)
npm run build    # Compile TypeScript
```

### Client

```bash
npm run dev              # Dev server Vite
npm run build            # Build de production
npm run lint             # ESLint
npm run storybook        # Storybook
npm run build-storybook  # Build Storybook statique
```
