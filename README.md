# 🌸 VYANA – AI Mental Health Companion
## Full Stack Development Lab Project

---

## Tech Stack
- **Backend**: Node.js + Express.js
- **Database**: MongoDB + Mongoose ODM
- **Frontend**: Vanilla HTML5, CSS3, JavaScript
- **Auth**: bcryptjs + express-session
- **Design**: Custom CSS, Google Fonts (Poppins + Nunito)

---

## Lab Experiments Mapping

| Experiment | Implementation |
|---|---|
| Exp 1 – Node.js Setup | `server.js` – Express server, `/api/hello` endpoint |
| Exp 2 – Login System | `routes/auth.js` – Register, Login, Session auth |
| Exp 3 – File Operations | `server.js` + `routes/admin.js` – Access & user logs |
| Exp 4 – HTTP Requests | All routes handle GET/POST/PUT/DELETE |
| Exp 5 – MongoDB Basics | `models/` – User, Chat, MoodEntry, SelfCare collections |
| Exp 6 – CRUD Operations | All routes – Create, Read, Update, Delete |
| Exp 7 – Count/Limit/Sort/Skip | `routes/mood.js`, `routes/chat.js`, `routes/admin.js` |

---

## Project Structure
```
vyana/
├── server.js              # Main entry (Exp 1, 4)
├── .env                   # Environment config
├── package.json
├── models/
│   ├── User.js            # User schema (Exp 5)
│   ├── Chat.js            # Chat schema (Exp 5)
│   ├── MoodEntry.js       # Mood schema (Exp 5)
│   └── SelfCare.js        # SelfCare schema (Exp 5)
├── routes/
│   ├── auth.js            # Login/Register (Exp 2, 6)
│   ├── dashboard.js       # Dashboard API
│   ├── chat.js            # Chat CRUD (Exp 6, 7)
│   ├── mood.js            # Mood CRUD + analytics (Exp 6, 7)
│   ├── selfcare.js        # Self-care suggestions
│   ├── profile.js         # Profile CRUD (Exp 6, 7)
│   └── admin.js           # Admin panel (Exp 3, 7)
├── middleware/
│   └── auth.js            # Session middleware
├── public/
│   ├── css/style.css      # Complete VYANA stylesheet
│   ├── js/main.js         # Global utilities
│   └── pages/
│       ├── landing.html   # Home page
│       ├── login.html     # Login (Exp 2)
│       ├── register.html  # Register (Exp 2)
│       ├── dashboard.html # User dashboard
│       ├── chat.html      # AI chat interface
│       ├── chat-history.html
│       ├── mood.html      # Mood tracker (Exp 6, 7)
│       ├── selfcare.html  # Self-care sanctuary
│       ├── emergency.html # Crisis support
│       ├── profile.html   # User profile (Exp 6)
│       ├── admin.html     # Admin panel (Exp 7)
│       └── 404.html
└── logs/                  # Auto-created (Exp 3)
    ├── access.log
    └── users.log
```

---

## Setup & Run

### Prerequisites
- Node.js v16+
- MongoDB running locally (or MongoDB Atlas)

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Configure environment
# Edit .env file - set MONGO_URI if using Atlas

# 3. Start server
npm start
# or for development:
npm run dev
```

### Access
- App: http://localhost:3000
- Admin: Register then manually set `role: "admin"` in MongoDB

---

## Pages
| Route | Page |
|---|---|
| `/` | Landing Page |
| `/auth/login` | Login |
| `/auth/register` | Register |
| `/dashboard` | User Dashboard |
| `/chat` | AI Chat |
| `/chat/history` | Chat History |
| `/mood` | Mood Tracker |
| `/selfcare` | Self-Care Sanctuary |
| `/selfcare/emergency` | Emergency Support |
| `/profile` | User Profile |
| `/admin` | Admin Panel |

---

## Color Palette
- **Background**: #F0E6FF (Soft Lavender)
- **Primary**: #C084FC (Lavender Purple)  
- **Accent**: #B5C9B0 (Sage Green)
- **Warm**: #FFDAB9 (Peach)
- **Text**: #4A3B5C (Deep Purple)
