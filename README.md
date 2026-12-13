# myarux.in
Needs Node 24+.

1. `npm install`
2. Copy `.env.example` to `.env` and set ADMIN_PASSWORD
3. Local: run `npm run api` and `npm run dev` in two terminals (site: localhost:5173, leads: localhost:3000/admin)
4. Live: `npm run build && npm start`, on a VPS with HTTPS. Keep and back up `leads.db`.

Admin login: any username, your ADMIN_PASSWORD.
