# 🌧️ FloodWatch – Smart Urban Waterlogging Reporting System

**Don't just report flooded roads. Help people understand which roads are safe to pass.**

FloodWatch is a full-stack web application that allows citizens to report waterlogging incidents and view road conditions through an interactive map. It helps communities share real-time information about waterlogged roads and make more informed travel decisions.

## 🌐 Live Demo

- **Live Website:** https://floodwatch-lake.vercel.app/
- **Backend API:** https://floodwatch-backend-nnhg.onrender.com/api/incidents
- **GitHub Repository:** https://github.com/Rasika075/FloodWatch

## ✨ Features

- Report waterlogging incidents.
- View reported incidents on an interactive map.
- Display road conditions using status indicators.
- Track incident severity and report freshness.
- View total, open, blocked, caution and unknown reports.
- Search and filter reported incidents.
- Edit and delete existing reports.
- View incident locations using latitude and longitude.
- Responsive user interface.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| React.js | Frontend development |
| Vite | Frontend build tool |
| PostgreSQL | Cloud database |
| MySQL | Local database option |
| Leaflet | Interactive maps |
| OpenStreetMap | Map tiles |
| REST APIs | Frontend-backend communication |
| Maven | Backend build management |
| Git & GitHub | Version control |
| Render | Backend deployment |
| Vercel | Frontend deployment |

## 🏗️ Project Architecture

```text
              USER
                |
                v
       React.js Frontend
          (Vercel)
                |
                v
          REST APIs
                |
                v
       Spring Boot Backend
           (Render)
                |
                v
        Spring Data JPA
                |
                v
       PostgreSQL Database
             (Neon)
```

## 📂 Project Structure

```text
FloodWatch/
│
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/floodwatch/backend/
│   │       │       ├── controller/
│   │       │       ├── entity/
│   │       │       ├── repository/
│   │       │       ├── service/
│   │       │       └── exception/
│   │       └── resources/
│   │           └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── App.css
│   ├── public/
│   └── package.json
│
└── README.md
```

## ⚙️ Run Locally

### Prerequisites

- Java JDK 21
- Node.js and npm
- Maven
- PostgreSQL or MySQL

### 1. Clone the repository

```bash
git clone https://github.com/Rasika075/FloodWatch.git
cd FloodWatch
```

### 2. Start the backend

```bash
cd backend
```

Configure database credentials using environment variables:

```text
DB_URL
DB_USERNAME
DB_PASSWORD
```

Then run:

```bash
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Start the frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:8080
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔗 API Endpoints

Base URL: `/api/incidents`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | Get all incidents |
| GET | `/api/incidents/{id}` | Get incident by ID |
| POST | `/api/incidents` | Create an incident |
| PUT | `/api/incidents/{id}` | Update an incident |
| DELETE | `/api/incidents/{id}` | Delete an incident |

## 🚦 Road Status Categories

- **OPEN:** Reported as passable.
- **CAUTION:** Conditions are uncertain; use caution.
- **BLOCKED:** Reported as impassable.
- **UNKNOWN:** Insufficient or outdated information.

**Disclaimer:** FloodWatch displays community-reported road conditions. It does not provide official flood predictions or guarantee that a road is safe to travel.

## 🚀 Deployment

- Frontend: Vercel
- Backend: Render
- Database: Neon PostgreSQL

## 👩‍💻 Developer

Developed as a full-stack project to apply practical knowledge of Java, Spring Boot, React.js, REST APIs, databases and cloud deployment.

---

⭐ If you find this project interesting, consider giving the repository a star!