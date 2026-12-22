# Women Support and Awareness Portal
A MERN app where visitors browse information on women's rights, government schemes, helplines and support organizations, and an admin manages it.

## Features
Visitors: home page, list, category filter, title search, details. Admin: login, logout, add, edit, delete, table dashboard.

## Technologies
React, React Router, Vite, Node.js, Express, MongoDB, Mongoose, JWT, bcrypt.

## Run in VS Code
Needs Node.js 20 or newer and a MongoDB Atlas connection string (or local MongoDB).

Terminal 1:

    cd server
    npm install
    copy .env.example .env      (Mac/Linux: cp)
    # edit .env, then:
    npm run seed
    npm run dev

Terminal 2:

    cd client
    npm install
    copy .env.example .env      (Mac/Linux: cp)
    npm run dev

Open http://localhost:5173

## Environment variables
Server: PORT, MONGO_URI, JWT_SECRET, CLIENT_URL, ADMIN_EMAIL, ADMIN_PASSWORD
Client: VITE_API_URL

## API endpoints
| Method | Path | Access |
|---|---|---|
| POST | /api/auth/login | Public |
| GET | /api/resources | Public |
| GET | /api/resources/:id | Public |
| POST | /api/resources | Admin |
| PUT | /api/resources/:id | Admin |
| DELETE | /api/resources/:id | Admin |

## Test admin login
Fill in a demo-only login before submitting: email ______, password ______

## Postman checks
1. POST /api/auth/login with JSON {"email":"...","password":"..."}: copy the token.
2. GET all and GET one: expect 200 without a token.
3. POST, PUT, DELETE without a token: expect 401.
4. Repeat with Authorization: Bearer <token>: expect 201 or 200.
5. Send a 5-letter description or website "abc": expect 400.

## Deployment
1. Atlas: create a free cluster and database user, allow your host's IP, copy the connection string.
2. Backend (for example Render): root `server`, build `npm install`, start `npm start`, add the server variables. Run `npm run seed` once from your computer against the Atlas URI.
3. Frontend (for example Vercel): root `client`, set VITE_API_URL to https://YOUR-BACKEND/api. vercel.json keeps page refresh working.
4. Set CLIENT_URL on the backend to the frontend URL (no trailing slash) and redeploy.

## How it works (revise before your viva)
- Login: bcrypt compares the password with the stored hash, then the server signs a JWT.
- Protection: `requireAdmin` verifies the JWT on the server. The React `Private` route only hides pages; it is not the real security.
- `useEffect` fetches data when a page opens; `useState` holds it and redraws the page.
- Search and filter run in the browser on the fetched list.
- Limitation: the token is kept in localStorage, which is simple but readable by injected scripts.
