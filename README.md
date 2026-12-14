# 🏀 NBA Playoff Prediction App - Frontend

Welcome to the **NBA Playoff Prediction App** frontend repository! This is a **React + Vite + TypeScript** application that provides an interactive UI for users to make and manage NBA playoff predictions.

## 🚀 Features
- 📊 **User Authentication** (JWT & Google OAuth)
- 🔮 **Make Predictions** on NBA playoff series and games
- 📈 **Leaderboard & Rankings**
- 🔔 **Real-time Updates** on match results
- 🎨 **Responsive UI** with **Tailwind CSS** & **Material UI**
- 🌐 **Communication with Backend (NestJS)**
- 🖥️ **Deployed with Docker & Nginx Reverse Proxy**

---

## 🏗️ Tech Stack
- **Frontend:** React (Vite + TypeScript)
- **Styling:** Tailwind CSS, Material UI
- **State Management:** Context API
- **API Calls:** Axios
- **Authentication:** JWT + Google OAuth
- **Deployment:** Docker + Nginx

---



## ECS: new runtime variable

`VAPID_PUBLIC_KEY` (Web Push) must be set on the frontend task. It has to be the same public key as the backend's `VAPID_PUBLIC_KEY`. It is injected into `config.js` at container start via `envsubst`; if empty, the push opt-in UI is hidden. See the backend README ("ECS deployment checklist") for the full list and deploy order.
