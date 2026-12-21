 # ♟️ Broot Chess

**Live Site:** [Play Now](https://broot-chess-frontend-fj9b.onrender.com)

A real-time, multiplayer chess game built using **React**, **WebSockets**, and **TypeScript**. Challenge friends or play as a guest instantly — no signup needed!

---

## 🌟 Features

- ✅ **Guest & Authenticated Login**
- ✅ **Real-Time Multiplayer via WebSockets**
- ✅ **Beautiful Responsive Chessboard UI**
- ✅ **Move Validation using chess.js**
- ✅ **Game Timer with Countdown Logic**
- ✅ **Rematch & Notification System**
- ✅ **Persistent Game History**
- ✅ **Mobile-Friendly Design**

---

## 🛠️ Tech Stack

**Frontend:** React, Vite, TypeScript, Tailwind CSS  
**Backend:** Node.js, Express, WebSocket (ws)  
**State Management:** React Context API  
**Game Logic:** [chess.js](https://github.com/jhlywa/chess.js)  
**Deployment:** Render

---

## 🚀 Getting Started

### Clone & Install

```bash
git clone https://github.com/your-username/broot-chess-frontend.git
cd broot-chess-frontend
npm install
```

### Run Locally

```bash
npm run dev
```

Make sure your backend server is also running (WebSocket + API) on the expected ports.

### Run all services locally

The local environment files are `.env.development.local` in `frontend`, `backend`,
and `ws`. They are ignored by Git. Each service also has an `.env.example` listing
its configuration. Vite uses the checked-in `frontend/.env.production` for the
public production API and WebSocket URLs; do not put credentials in frontend env
files because `VITE_` values are included in browser builds.

Before starting the backend, set `DATABASE_URL` in `backend/.env.development.local`
to a **local** PostgreSQL database. The production database URL is intentionally
not copied into the local configuration. After setting it, generate the Prisma
client and apply the schema to that local database from `backend`:

```bash
npx prisma generate
npx prisma db push
```

In three terminals, from the repository root, start the services:

```bash
cd backend
npm install
npm run dev
```

```bash
cd ws
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```

The frontend runs on `http://localhost:5173`, the API on
`http://localhost:5000`, and the WebSocket server on `ws://localhost:8080`.
Backend and WebSocket services load `.env.development.local` for `npm run dev`;
production processes load `.env` plus variables provided by the hosting platform.

Google sign-in is optional for local startup. To use it, create/configure a Google
OAuth client with `http://localhost:5173` as an authorized JavaScript origin and
`http://localhost:5000/auth/google/callback` as an authorized redirect URI, then
fill the Google client ID and secret in the backend local environment file. Guest
and email login do not require Google OAuth.

---

## 📷 Preview

![Screenshot](https://github.com/user-attachments/assets/ed0b199e-b786-42c2-939a-2efadce299ed)
<img width="1919" height="977" alt="Screenshot" src="https://github.com/user-attachments/assets/d909e3d3-7335-4481-9182-99630e3420ff" />
<img width="1899" height="978" alt="Screenshot" src="https://github.com/user-attachments/assets/af2222d5-b213-4494-8779-da484a70659f" />
<img width="1919" height="980" alt="Screenshot" src="https://github.com/user-attachments/assets/3fb1a13e-ca10-4039-a66e-b6542d4ecadf" />
<img width="1919" height="977" alt="Screenshot" src="https://github.com/user-attachments/assets/3079fdb6-2390-41ee-ad24-833800168e85" />

---

## 📂 Project Structure (Frontend)

```
src/
├── components/       // UI Components
├── context/          // Global State
├── hooks/            // Custom Hooks    
├── screens/          // Login, Game, etc.
├── App.tsx
├── main.tsx
```

---

## 👥 Contributing

Want to contribute?

1. Fork the repo
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes
4. Push to the branch
5. Open a Pull Request 🚀

---

## 🙌 Credits

- [chess.js](https://github.com/jhlywa/chess.js) – Game rules and move validation  
- [react-router-dom](https://reactrouter.com/) – Routing  
- [framer-motion](https://www.framer.com/motion/) – Animations  
- [tailwindcss](https://tailwindcss.com/) – Styling

---