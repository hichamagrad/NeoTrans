# NeoTrans - Project Guide

**NeoTrans** is a logistics and real-time transport tracking platform built with **Node.js**, **React**, **MongoDB**, and **Neo4j**.

## 1. Prerequisites
- **Node.js** (v18+)
- **MongoDB** (Local or Atlas)
- **Neo4j** (Desktop or AuraDB)

## 2. Visual Tour

### Landing Page
![Landing Page](docs/screenshots/landing_page.png)

### Dashboards
| Admin | Client | Driver |
|-------|--------|--------|
| ![Admin](docs/screenshots/admin_dashboard.png) | ![Client](docs/screenshots/client_dashboard.png) | ![Driver](docs/screenshots/driver_dashboard.png) |

### Real-time Tracking
![Tracking](docs/screenshots/admin_tracking.png)

## 3. Validation & Setup

### Database Configuration
Ensure your databases are running.
- **MongoDB**: Default `mongodb://localhost:27017/neotrans`
- **Neo4j**: Default `bolt://localhost:7687` (User: `neo4j`, Pass: `password`)

*Note: You can update credentials in `backend/.env`.*

### Backend Setup
1. Navigate to backend: `cd backend`
2. Install dependencies: `npm install`
3. **Seed Database**:
   ```bash
   # Populates MongoDB (Admin, Client, Driver, Vehicles)
   npx ts-node database/mongo/seed.ts
   
   # Configures Neo4j (Constraints, Cities, Graph Model)
   npx ts-node database/neo4j/seed.ts
   ```
4. Start Server:
   ```bash
   npm run dev
   ```
   *Server runs on port 5000.*

### Frontend Setup
1. Navigate to frontend: `cd frontend`
2. Install dependencies: `npm install`
3. Start Client:
   ```bash
   npm run dev
   ```
   *Client runs on port 3000.*

## 4. Usage Flow

### Accounts (Pre-seeded)
| Role       | Email               | Password |
|------------|---------------------|----------|
| **Admin**  | `admin@neotrans.ma` | `123456` |
| **Client** | `client@alpha.ma`   | `123456` |
| **Driver** | `ahmed@driver.ma`   | `123456` |

### Step-by-Step Scenario
1. **Login as Client**:
   - Go to `http://localhost:3000`
   - Login with `client@alpha.ma`.
   - Submit a new Transport Request.
   
2. **Login as Admin**:
   - Logout and login as `admin@neotrans.ma`.
   - Go to "Pending Assignments".
   - Assign a Driver and Vehicle to the request.
   
3. **Login as Driver**:
   - Login as `ahmed@driver.ma`.
   - Start the mission.
   - Click "Send GPS Ping" to simulate tracking updates.
   
4. **Graph Visualization**:
   - Open **Neo4j Browser**.
   - Run `MATCH (n) RETURN n` to see how Users, Transports, and Tracking points are connected in the graph.

## 5. Architecture Notes
- **Dual-Write**: Creates operations in MongoDB immediately and syncs relationships to Neo4j in the background via `SyncService`.
- **Design**: Frontend uses strictly defined CSS variables in `index.css` to match the Figma moodboard (Glassmorphism, dark/vibrant theme).
