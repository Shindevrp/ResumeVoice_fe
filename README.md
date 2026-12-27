# Alba chat

An elegant Vite/React chat client with a NestJS and PostgreSQL API. Conversations belong to the signed-in user, and a new thread is persisted only after its first message is sent.

## Run locally

1. Start PostgreSQL: `docker compose up -d`
2. Copy `server/.env.example` to `server/.env`
3. Install and seed the API:
   - `cd server`
   - `npm install`
   - `npm run seed`
   - `npm run start:dev`
4. In another terminal, from the project root:
   - `npm install`
   - `npm run dev`

Open `http://localhost:5173` and sign in with:

- Email: `guru123@gmail.com`
- Password: `Guru@123`

The API currently returns a polished placeholder assistant response so the full UI and persistence flow can be tested. Replace `buildDemoResponse` in `server/src/threads/threads.service.ts` when an AI provider is ready.
