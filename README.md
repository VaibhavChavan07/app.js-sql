# app.js-sql

Simple Express + MySQL example that renders user count and shows users.

## Quick start

1. Install dependencies:

```bash
npm install
```

2. Configure database connection in `index.js` (host, user, password, database).

3. Run:

```bash
npm run dev   # development with nodemon
# or
npm start     # production
```

4. Open http://localhost:3000 and http://localhost:3000/user

## Notes
- Ensure the `delta` database and `user` table exist and your DB credentials are correct.
- Consider storing DB credentials in environment variables or a `.env` file (add `.env` to `.gitignore`).
