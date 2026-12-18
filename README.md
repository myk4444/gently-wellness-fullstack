# 🌿 Gently — Full-Stack Wellness App

### Find Your Inner Peace. One Gentle Moment at a Time.

Gently is a mobile-first personal wellness application designed to encourage mindfulness, emotional awareness, and daily self-reflection.

Originally developed as a frontend application for WEBD 164 — JavaScript, Gently has evolved into a full-stack application for WEBD 172 — Full-Stack JavaScript Development.

The application combines a calming user experience with secure authentication, database integration, mood tracking, and personalized wellness journaling.

## 🔗 Project Links

- Live Full-Stack Application: [Gently Wellness App](https://gently-wellness.onrender.com/)
- Live Backend API: [Gently Wellness API](https://gently-wellness-api.onrender.com/)
- API Health Check: [Gently API Health](https://gently-wellness-api.onrender.com/api/health)
- Full-Stack GitHub Repository: [WEBD 172 Gently](https://github.com/myk4444/gently-wellness-fullstack)
- Original Frontend Application: [Gently Wellness App](https://myk4444.github.io/gently-wellness-app/)
- Original GitHub Repository: [WEBD 164 Gently](https://github.com/myk4444/gently-wellness-app)
- Design Portfolio: [Gently Mobile App Design](https://www.miyukiboulware.com/gently-mobile-app-design)

## 🎯 Project Purpose

Gently encourages users to slow down, reconnect with themselves, and develop healthier habits through mindful daily reflection.

The application provides a personal space where users can record their emotions, reflect on their experiences, and revisit previous journal entries.

This project demonstrates the transition from interaction design and frontend development to full-stack application development.

## ✨ Features

### User Experience

- Mobile-first responsive design
- Calming dark green, turquoise, and soft gold color palette
- Custom Gently branding and illustrations
- Welcome and wellness onboarding screens
- Personalized wellness dashboard
- Accessible form labels and interactive controls
- Loading states and user feedback

### User Authentication

- User registration
- Secure login and logout
- Password confirmation and validation
- Password hashing with bcrypt
- JSON Web Token (JWT) authentication
- Protected API routes
- User-specific journal access

### Wellness Journal

- Five daily mood options: Happy, Calm, Neutral, Sad, and Stressed
- Daily written reflections
- 2,000-character reflection limit
- Real-time character counter
- Create, read, update, and delete journal entries
- Chronological journal history with creation dates
- Confirmation before deleting entries
- Persistent database storage
- Journal state cleared upon logout

## 🛠️ Technology Stack

| Category | Technologies |
| --- | --- |
| Frontend | React, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Security | Helmet, CORS, express-rate-limit |
| Validation | express-validator |
| Development Tools | VS Code, Git, GitHub |
| API Testing | Postman |
| Database Management | MongoDB Compass |
| Code Quality | ESLint |
| AI-Assisted Development | AI development assistant |
| Cloud Database | MongoDB Atlas |
| Deployment | Render |

## 🏗️ Application Architecture

```text
React Frontend
      |
      | HTTP / REST API
      | JWT Authentication
      |
Express / Node.js Backend
      |
      | Mongoose
      |
MongoDB Database
```

The React frontend communicates with the Express backend through REST API requests.

The backend handles authentication, input validation, authorization, and database operations.

MongoDB stores user accounts and wellness journal entries. Protected journal routes restrict access to entries belonging to the authenticated user.

## 📁 Project Structure

```text
gently-wellness-fullstack/
├── client/
│   ├── public/
│   │   └── images/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── jsjqfinal.css
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Journal.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── journalRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── .gitignore
└── README.md
```

## 🚀 Local Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB Community Server or MongoDB Atlas
- Git

### 1. Obtain the Project

Clone the full-stack project repository and open the project folder in your preferred code editor.

```bash
git clone https://github.com/myk4444/gently-wellness-fullstack.git
cd gently-wellness-fullstack
```

### 2. Install Backend Dependencies

From the project root:

```bash
cd server
npm install
```

### 3. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory using `.env.example` as a reference.

```env
PORT=5001
MONGODB_URI=mongodb://127.0.0.1:27017/gently_wellness
JWT_SECRET=replace_with_a_secure_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the JWT secret placeholder with a securely generated random value.

Never commit actual environment secrets or database credentials to GitHub.

### 4. Start MongoDB

Ensure that your local MongoDB service is running, or configure a valid MongoDB Atlas connection string.

### 5. Start the Backend

From the `server` directory:

```bash
npm run dev
```

The local backend runs at:

```text
http://localhost:5001
```

### 6. Install Frontend Dependencies

Open a separate terminal from the project root:

```bash
cd client
npm install
```

### 7. Start the Frontend

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

## ⚙️ Environment Variables

### Backend

| Variable | Purpose |
| --- | --- |
| `PORT` | Express server port |
| `MONGODB_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify authentication tokens |
| `CLIENT_URL` | Allowed frontend origin for CORS |
| `NODE_ENV` | Production mode enables the configured trusted proxy setting |

### Frontend

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | Backend API base URL |

The frontend defaults to `http://localhost:5001` during local development when `VITE_API_URL` is not configured.

For production deployment, configure `VITE_API_URL` with the deployed backend URL.

## 📡 REST API Endpoints

### Health Check

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| GET | `/api/health` | Check backend availability | No |

### Authentication

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Register a new user | No |
| POST | `/api/auth/login` | Authenticate an existing user | No |
| GET | `/api/auth/me` | Retrieve the authenticated user | Yes |

### Wellness Journal

| Method | Endpoint | Description | Protected |
| --- | --- | --- | --- |
| POST | `/api/journals` | Create a journal entry | Yes |
| GET | `/api/journals` | Retrieve the user's journal entries | Yes |
| PUT | `/api/journals/:id` | Update an owned journal entry | Yes |
| DELETE | `/api/journals/:id` | Delete an owned journal entry | Yes |

Protected endpoints require a valid JWT in the Authorization header.

```text
Authorization: Bearer YOUR_TOKEN
```

## 🗄️ Database Models

### User

- Name
- Email address
- Hashed password
- Creation and update timestamps

### Journal

- Associated user ID
- Selected mood
- Written reflection
- Creation and update timestamps

Each journal entry is associated with its owner through a MongoDB ObjectId reference.

## 🔐 Security Implementation

Gently incorporates several security practices introduced throughout WEBD 172:

- Password hashing using bcryptjs
- JWT-based authentication
- Authentication middleware for protected routes
- User-specific authorization for journal operations
- Helmet security headers
- CORS configuration
- API and authentication rate limiting
- Server-side input validation
- Duplicate email prevention
- Environment variables for sensitive configuration
- Generic server error responses
- Exclusion of sensitive files through `.gitignore`

Journal entries are restricted to their authenticated owners.

## 🧪 Testing and Verification

The application was tested locally using Postman, MongoDB Compass, and browser-based interaction.

| Test | Result |
| --- | --- |
| User registration | Passed |
| User login | Passed |
| Duplicate email prevention | Passed |
| Invalid input validation | Passed |
| Incorrect password rejection | Passed |
| Missing or invalid JWT rejection | Passed |
| Authentication rate limiting | Passed |
| Create journal entry | Passed |
| Retrieve journal entries | Passed |
| Update journal entry | Passed |
| Delete journal entry | Passed |
| Delete confirmation and cancellation | Passed |
| Database persistence after logout and login | Passed |
| User-specific journal access | Passed |
| ESLint validation | Passed |
| Production frontend build | Passed |

### Code Quality

From the `client` directory:

```bash
npm run lint
npm run build
```

Both commands completed successfully during local testing.

## 🌐 Production Deployment

The full-stack Gently Wellness App was successfully deployed on December 17, 2026.

| Component | Hosting Platform |
| --- | --- |
| React Frontend | Render Static Site |
| Express Backend | Render Web Service |
| MongoDB Database | MongoDB Atlas |
| Source Code | GitHub |

### Deployment Configuration

| Setting | Frontend | Backend |
| --- | --- | --- |
| Root directory | `client` | `server` |
| Build command | `npm ci && npm run build` | `npm ci` |
| Publish directory | `dist` | Not applicable |
| Start command | Not applicable | `npm start` |

The frontend uses `VITE_API_URL=https://gently-wellness-api.onrender.com`. The backend uses `CLIENT_URL=https://gently-wellness.onrender.com` and securely configured database and JWT environment variables. Actual credentials are not included in the repository.

MongoDB Atlas provides persistent cloud storage. The database connection uses a database-specific read/write account and network access restrictions.

### Production Verification

| Test | Result |
| --- | --- |
| Frontend and backend deployment | Passed |
| MongoDB Atlas connection | Passed |
| User registration and onboarding | Passed |
| User login and logout | Passed |
| Create journal entry | Passed |
| Read journal entries | Passed |
| Update journal entry | Passed |
| Delete journal entry | Passed |
| Database persistence across login sessions | Passed |
| Automatic backend redeployment from GitHub | Passed |

Production configuration includes HTTPS, environment-based secrets, CORS restrictions, and a conditional Express trusted proxy setting for rate limiting. The backend redeployed successfully after the proxy change, and no new proxy warnings were visible in the latest reviewed logs. Independent verification of production proxy hop count and rate-limiting behavior remains a future testing task.

**Note:** The backend is hosted on Render's free tier. Please allow 50 seconds or more for the initial request if the server has been inactive.

## 🎨 Design Philosophy

Gently was designed around simplicity, emotional comfort, and mindful interaction.

The dark green background creates a peaceful atmosphere, while turquoise accents and soft gold elements provide visual warmth and hierarchy.

The full-stack version preserves the original mobile-first design, custom illustrations, typography, and brand identity while introducing functional backend services.

## 📈 Project Evolution

| Original WEBD 164 Application | WEBD 172 Full-Stack Application |
| --- | --- |
| HTML, CSS, JavaScript, and jQuery | React-based frontend |
| Frontend wellness prototype | Functional full-stack application |
| Registration and login interface | Database-backed authentication |
| Wellness onboarding | Personalized wellness dashboard |
| Frontend interactions | REST API integration |
| Static user experience | Persistent user-specific journal data |

## 🤖 AI-Assisted Development

An AI development assistant was used throughout this project to support:

- Application architecture and planning
- React component development
- Express API implementation
- MongoDB integration
- Authentication and security implementation
- Debugging and troubleshooting
- Testing strategies
- Documentation and code review

AI-generated suggestions were reviewed, implemented, and tested incrementally to verify functionality and strengthen understanding of full-stack development concepts.

## ⚠️ Known Limitations

- Authentication tokens are stored in React state, so refreshing the browser requires users to log in again.
- Guided meditation content is not yet implemented.
- Password recovery and email verification are not yet available.
- User profile management is not yet implemented.
- Automated test coverage has not yet been implemented.
- The backend uses Render’s free tier, which may require 50 seconds or more to respond after inactivity.
- Production rate-limiting behavior and proxy configuration have not been independently verified under load.

Gently is an educational wellness application and is not intended to provide medical advice, diagnosis, or mental health treatment.

## 🌱 Future Enhancements

- Guided meditation library
- Breathing exercises
- Wellness goal tracking
- Mood history visualization
- Personalized wellness insights
- User profile management
- Password recovery and email verification
- Improved session management
- Automated testing
- Progressive Web App (PWA) support

## 🎓 Academic Information

- Course: WEBD 172 — Full-Stack JavaScript Development
- Instructor: Kris Secor
- Semester: Fall 2026
- Project: Full-Stack JavaScript Final Project

## 👩🏻‍💻 About the Developer

**Miyuki Boulware**

Interaction Designer | Web Developer

Gently reflects my interest in combining thoughtful interaction design, technology, mindfulness, and personal wellness to create meaningful digital experiences.

- Portfolio: [miyukiboulware.com](https://www.miyukiboulware.com/)
- GitHub: [myk4444](https://github.com/myk4444)

---

Designed and developed by Miyuki Boulware.

*One gentle moment at a time.* 🌿