
# FloodWatch – Smart Urban Waterlogging Reporting System

FloodWatch is a full-stack web application that helps citizens report waterlogging incidents and view road conditions on an interactive map.

The platform allows users to submit reports, track reported incidents, and understand which roads are marked as Open, Caution, Blocked, or Unknown.

## Live Demo

- **Frontend:** https://floodwatch-lake.vercel.app/
- **Backend API:** https://floodwatch-backend-nnhg.onrender.com/api/incidents
- **GitHub Repository:** https://github.com/Rasika075/FloodWatch

## Project Screenshots

### Home Page
![FloodWatch Home Page](frontend/public/screenshots/home.png)

### Interactive Map
![FloodWatch Map](frontend/public/screenshots/map.png)

## Features

- Report waterlogging incidents with title and description.
- Add location using latitude and longitude.
- View incidents on an interactive map.
- View road status and severity.
- Edit and delete reports.
- Search and filter incidents.
- View dashboard statistics.
- See when a report was submitted.
- Identify reported locations using map markers.

## Technology Stack

| Part | Technology |
|---|---|
| Frontend | React.js, Vite |
| Styling | CSS |
| Backend | Java 21, Spring Boot |
| Database | PostgreSQL (Neon) |
| ORM | Spring Data JPA, Hibernate |
| Maps | Leaflet, OpenStreetMap |
| Build Tool | Maven |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

## Project Structure

```text
FloodWatch/
├── backend/
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       └── resources/
│   ├── pom.xml
│   └── Dockerfile
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Road Status

- **Open:** Reported as passable.
- **Caution:** Conditions are uncertain; proceed carefully.
- **Blocked:** Reported as impassable.
- **Unknown:** Insufficient or outdated information.

## Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Rasika075/FloodWatch.git
cd FloodWatch
```

### 2. Run the backend

Configure the following environment variables for your database:

```text
DB_URL=your_database_jdbc_url
DB_USERNAME=your_database_username
DB_PASSWORD=your_database_password
```

Then run:

```bash
cd backend
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Run the frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | Get all incidents |
| GET | `/api/incidents/{id}` | Get incident by ID |
| POST | `/api/incidents` | Create a new incident |
| PUT | `/api/incidents/{id}` | Update an incident |
| DELETE | `/api/incidents/{id}` | Delete an incident |

## Important Note

FloodWatch displays community-reported road conditions. The information is not an official flood warning or a guarantee that a road is safe to travel.

## Future Enhancements

- User authentication and authorization.
- Community verification of reports.
- Duplicate incident detection.
- Advanced analytics and hotspot identification.
- Report freshness and automatic status updates.

---

**Developed as a Full Stack Development Project**
