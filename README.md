# Premium MERN Todo — MongoDB Atlas + Cloudinary

Enterprise-grade MERN todo app built to verify MongoDB Atlas and Cloudinary integrations
across local, VPS, Render, Railway, Vercel, and custom-domain environments.

## Stack

- **Frontend**: React (Vite), Tailwind, Axios, TanStack Query, React Hook Form, React Toastify, Framer Motion
- **Backend**: Node.js, Express, Mongoose, Cloudinary, Multer, Express-Validator
- **DB**: MongoDB Atlas
- **Storage**: Cloudinary

## Quick start

```bash
# 1. clone / unzip
cd mern-todo

# 2. backend
cd server
cp .env.example .env       # fill in MONGODB_URI + CLOUDINARY_*
npm install
npm run dev                # http://localhost:5000

# 3. frontend (new terminal)
cd ../client
cp .env.example .env       # VITE_API_URL=http://localhost:5000/api
npm install
npm run dev                # http://localhost:5173
```

Open <http://localhost:5173>. The Dashboard verifies live MongoDB + Cloudinary connectivity.

## Environment

### `server/.env`
```
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxx.mongodb.net/mern_todo?retryWrites=true&w=majority
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CORS_ORIGIN=http://localhost:5173
```

### `client/.env`
```
VITE_API_URL=http://localhost:5000/api
```

## MongoDB Atlas setup

1. Create a free cluster at <https://cloud.mongodb.com>.
2. **Database Access** → add a user with read/write.
3. **Network Access** → add `0.0.0.0/0` (or your server IP).
4. **Connect → Drivers** → copy the SRV connection string into `MONGODB_URI`.
5. Pick a database name in the URI path (e.g. `/mern_todo`).

## Cloudinary setup

1. Sign up at <https://cloudinary.com>.
2. Dashboard → copy **Cloud name**, **API Key**, **API Secret** into `server/.env`.
3. (Optional) create an upload preset; this app uses signed server-side uploads, no preset needed.

## API contract

| Method | Path                       | Description           |
| ------ | -------------------------- | --------------------- |
| GET    | `/api/health`              | Verifies Mongo + Cloudinary live |
| GET    | `/api/todos`               | List (search/filter/sort/paginate) |
| POST   | `/api/todos`               | Create |
| GET    | `/api/todos/:id`           | Read one |
| PUT    | `/api/todos/:id`           | Full update |
| PATCH  | `/api/todos/:id`           | Partial update (toggle status, etc.) |
| DELETE | `/api/todos/:id`           | Delete (cleans up Cloudinary image) |
| POST   | `/api/upload`              | Upload image (multipart `image`) |
| DELETE | `/api/upload/:publicId`    | Delete a Cloudinary image |

Query params on `GET /api/todos`:
`?search=&status=pending|completed&priority=low|medium|high&sort=-createdAt&page=1&limit=12`

## Deployment

### Render (backend)
- New Web Service → connect repo → root = `server`
- Build: `npm install`  Start: `npm start`
- Add env vars from `.env.example`
- Set `CORS_ORIGIN` to your frontend URL

### Vercel (frontend)
- Import repo → root = `client`
- Build: `npm run build`  Output: `dist`
- Env: `VITE_API_URL=https://<your-backend>.onrender.com/api`

### Railway
- Same as Render. Two services, one per folder.

### VPS + Nginx
```nginx
server {
  server_name api.yourdomain.com;
  location / {
    proxy_pass http://127.0.0.1:5000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
  }
}
server {
  server_name yourdomain.com;
  root /var/www/mern-todo/client/dist;
  index index.html;
  location / { try_files $uri /index.html; }
}
```
Run backend with PM2: `pm2 start src/server.js --name todo-api`.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `MongoServerError: bad auth` | Re-check username/password in URI; URL-encode special chars |
| Atlas connection hangs | Whitelist your IP in Network Access |
| Cloudinary 401 | Double-check cloud name / key / secret — no quotes in `.env` |
| CORS error in browser | Set `CORS_ORIGIN` on backend to the exact frontend origin |
| Images don't appear | Check the `image` URL returned by API; open it directly |
| Health says `down` | Hit `GET /api/health` directly to see which service failed |

## License
MIT
