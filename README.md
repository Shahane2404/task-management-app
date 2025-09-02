# 🚀 Task Management System (Laravel + Vue + Vuetify + Docker)

This project is a **Task Management Application** with:

- **Backend** → Laravel API (Repository pattern, Validation Requests, Events, Broadcasting)  
- **Frontend** → Vue 3 + Vuetify (Kanban-style UI)  
- **Docker** → Nginx, PHP-FPM, MySQL, Laravel  

---

## 📂 Project Structure

```
project-root/
├── backend/           # Laravel backend API
│   ├── app/
│   ├── routes/
│   ├── ...
│   └── Dockerfile
├── frontend/          # Vue + Vuetify frontend
│   ├── src/
│   └── package.json
├── docker/            
│   └── nginx/
│       └── default.conf
└── docker-compose.yml
```

---

## ⚙️ Prerequisites

Make sure you have installed:

- [Docker & Docker Compose](https://docs.docker.com/get-docker/)  
- [Node.js & npm](https://nodejs.org/) (for frontend development, if not using Docker for frontend)  

---

## 🐳 Run the Backend (Laravel API)

1. **Build and start containers**
   ```bash
   docker-compose up -d --build
   ```

2. **Install dependencies**
   ```bash
   docker exec -it laravel-app composer install
   docker exec -it laravel-app php artisan key:generate
   ```

3. **Run migrations & seed database**
   ```bash
   docker exec -it laravel-app php artisan migrate --seed
   ```

4. **Access API**
   - Laravel runs inside Docker at: [http://localhost](http://localhost)  

---

## 🎨 Run the Frontend (Vue + Vuetify)

1. Go to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npm run dev
   ```

4. Access frontend:
   - Vue runs by default at [http://localhost:5173](http://localhost:5173)  

---


## 📡 Notifications & Broadcasting

- Real-time notifications are powered by **Laravel Broadcasting** (`TaskAssigned` event).  
- Configure **Pusher** or **Laravel Websockets** in `backend/.env` if needed.  

---

