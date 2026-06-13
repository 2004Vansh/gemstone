# Gemstone Recommendation App 💎

A full-stack web application that recommends gemstones to users based on their zodiac sign and personal details.

## 🛠️ Tech Stack

| Layer     | Technology              |
|-----------|-------------------------|
| Frontend  | React.js (JavaScript)   |
| Backend   | Node.js + Express.js    |
| Database  | MongoDB                 |
| Styling   | Plain CSS               |

---

## 📁 Folder Structure

```
gemstone-app/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── Recommendation.js   # Recommendation schema
│   ├── routes/
│   │   ├── userRoutes.js       # User API routes
│   │   ├── recommendationRoutes.js  # Recommendation API routes
│   │   └── adminRoutes.js      # Admin stats routes
│   ├── utils/
│   │   └── gemstoneLogic.js    # Recommendation logic
│   ├── server.js               # Main server file
│   ├── .env                    # Environment variables
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── images/             # Gemstone images
    ├── src/
    │   ├── components/
    │   │   └── Navbar.js       # Navigation bar
    │   ├── pages/
    │   │   ├── Home.js         # Home page
    │   │   ├── RecommendationForm.js  # Form page
    │   │   ├── Result.js       # Result page
    │   │   ├── History.js      # History page
    │   │   └── Admin.js        # Admin page
    │   ├── App.js              # Main App with routing
    │   ├── App.css             # Global styles
    │   └── index.js            # Entry point
    └── package.json
```

---

## ⚙️ Environment Setup

### Prerequisites
Make sure you have these installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (local) OR [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free cloud)
- npm (comes with Node.js)

### Step 1: Clone/Download the Project
```bash
# Navigate to the project folder
cd gemstone-app
```

### Step 2: Setup the Backend
```bash
# Go into the backend folder
cd backend

# Install dependencies
npm install

# Create your .env file (already created, just verify MONGO_URI)
# Open .env and update MONGO_URI if needed:
# For local MongoDB:  MONGO_URI=mongodb://localhost:27017/gemstone_app
# For Atlas:          MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/gemstone_app

# Start the backend server
npm start
# OR for auto-reload during development:
npm run dev
```

The backend will start on: **http://localhost:5000**

### Step 3: Setup the Frontend
```bash
# Open a NEW terminal window
# Go into the frontend folder
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend will open in your browser at: **http://localhost:3000**

---

## 🌐 API Endpoints

### Users
| Method | Endpoint       | Description        |
|--------|---------------|--------------------|
| POST   | /api/users    | Create a new user  |
| GET    | /api/users    | Get all users      |

### Recommendations
| Method | Endpoint                     | Description                     |
|--------|-----------------------------|---------------------------------|
| POST   | /api/recommendations        | Create recommendation + save user |
| GET    | /api/recommendations        | Get all (supports search)       |
| GET    | /api/recommendations/:id    | Get single recommendation       |

**Search Parameters:**
- `?name=John` - Search by user name
- `?zodiacSign=Aries` - Search by zodiac sign
- `?gemstone=Ruby` - Search by gemstone name

### Admin
| Method | Endpoint          | Description                     |
|--------|------------------|---------------------------------|
| GET    | /api/admin/stats | Get total counts and top gemstone |

---

## 💎 Gemstone Recommendation Rules

| Zodiac Sign  | Recommended Gemstone |
|--------------|---------------------|
| Aries        | Ruby                |
| Taurus       | Emerald             |
| Gemini       | Emerald             |
| Cancer       | Pearl               |
| Leo          | Ruby                |
| Virgo        | Emerald             |
| Libra        | Diamond             |
| Scorpio      | Coral               |
| Sagittarius  | Yellow Sapphire     |
| Capricorn    | Blue Sapphire       |
| Aquarius     | Blue Sapphire       |
| Pisces       | Yellow Sapphire     |

---

## 📸 Features

1. **Home Page** - Welcome screen with "Get Started" button
2. **Recommendation Form** - Collects Name, Gender, Age, Zodiac Sign, Profession, Goal
3. **Result Page** - Shows recommended gemstone with image, description, benefits, usage
4. **History Page** - Table of all past recommendations with search
5. **Admin Page** - Stats: total recommendations, most popular gemstone, recent entries

---

## 🔰 Sample MongoDB Data

You can insert sample data using MongoDB Compass or the shell:

```javascript
// Sample Recommendation
{
  "userName": "Amit Sharma",
  "zodiacSign": "Aries",
  "gemstone": "Ruby",
  "description": "Ruby is a precious red gemstone...",
  "benefits": ["Boosts confidence", "Enhances energy"],
  "usageSuggestions": ["Wear on ring finger", "Best on Sunday"],
  "date": "2024-01-15"
}
```

---

## 🎓 For Beginners - Key Concepts

| Concept              | Where Used                          |
|---------------------|-------------------------------------|
| useState            | Form data, results, loading states  |
| useEffect           | Fetching data when page loads       |
| fetch() API         | Calling backend from frontend       |
| Express Router      | Organizing API routes               |
| Mongoose Schema     | Defining database structure         |
| MongoDB Aggregation | Counting and grouping data          |
| CORS                | Allowing cross-origin requests      |
| dotenv              | Hiding sensitive config in .env     |

---

## 🐛 Common Issues

**MongoDB not connecting?**
- Make sure MongoDB service is running: `mongod`
- Check your MONGO_URI in `.env`

**CORS error in browser?**
- Backend must be running on port 5000
- Check that `cors()` middleware is added in `server.js`

**Port already in use?**
- Change PORT in `.env` to another number like 5001
