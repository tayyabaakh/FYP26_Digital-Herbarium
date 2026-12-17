# Karachi University Herbarium

[![React](https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MySQL](https://img.shields.io/badge/MySQL-mysql2-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)

Karachi University Herbarium is a full-stack web application for browsing and managing botanical specimen records. It provides public herbarium listings and family/species exploration, plus role-based workflows for botanists and administrators.

Approved botanists can submit specimen information and images for review. Administrators can manage botanist applications, review specimen submissions, monitor dashboard statistics, and maintain herbarium records.

## Main Features

### Public
- Browse and search herbarium specimens.
- Filter records by family and scientific name.
- Explore botanical families and species pages.
- View public plant details and location information.
- Read About, Faculty and Staff, and Contact pages.
- Apply to become a botanist.
- Request and complete password resets.

### Botanist
- View botanist dashboard metrics.
- Create new specimen submissions.
- Save submission drafts.
- Upload specimen images.
- Use AI-assisted specimen-label extraction.
- View submitted records and their review status.
- View and update the profile.

### Administrator
- Review, approve, or reject botanist applications.
- Review, approve, or reject plant submissions.
- Activate or deactivate users.
- View dashboard statistics and submission trends.
- Browse and update herbarium records.

## Tech Stack

| Area | Technology |
| --- | --- |
| Frontend | React 19, Vite 7, React Router 7, Redux Toolkit |
| Styling | Tailwind CSS 4, Material UI, CSS |
| API client | Axios |
| Backend | Node.js, Express 5 |
| Database | MySQL using `mysql2/promise` |
| Authentication | JWT (`jsonwebtoken`) and `bcryptjs` |
| Media storage | Cloudinary and Multer |
| AI extraction | Groq SDK |
| Email | Nodemailer |
| Data and visualization | Recharts, Leaflet, OpenSeadragon |

## Architecture

```mermaid
flowchart LR
    Browser[React SPA] -->|REST API, JSON, multipart uploads| API[Express API]
    API -->|Parameterized queries| DB[(MySQL)]
    API -->|Specimen images| Cloudinary[Cloudinary]
    API -->|Label image extraction| Groq[Groq API]
    API -->|Password/reset and rejection mail| SMTP[SMTP provider]
```

The frontend is organized by screens, reusable components, API modules, Redux authentication state, and route guards. The backend uses Express routers, controllers, middleware, configuration modules, and services.

## Project Structure

```text
DigitalHerbarium_fyp26/
├── Backend/
│   ├── config/           # MySQL and Cloudinary configuration
│   ├── controllers/      # Authentication and feature handlers
│   ├── Middlewares/      # JWT, role, and image upload middleware
│   ├── models/           # Checked-in partial SQL definitions
│   ├── routes/           # Express route modules
│   ├── scripts/          # Import, migration, parsing, and admin seed utilities
│   └── services/         # AI-related and email services
├── frontend/
│   ├── public/
│   └── src/
│       ├── api/          # Axios client and endpoint modules
│       ├── components/   # Screens and reusable UI
│       ├── routes/       # Public and role-based route guards
│       └── store/        # Redux store and auth slice
├── package.json          # Repository-level utility dependencies
└── README.md
```

## Prerequisites

- Node.js and npm
- MySQL
- Cloudinary credentials for image uploads
- A Groq API key for AI-assisted label extraction
- SMTP credentials for password-reset and rejection emails
- A JWT secret

No Node.js or npm version is pinned in the repository.

## Installation

Clone and enter the repository:

```bash
git clone https://github.com/tayyabaakh/FYP26_Digital-Herbarium.git
cd FYP26_Digital-Herbarium
```

Install backend dependencies:

```bash
cd Backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Backend Environment Variables

Create `Backend/.env`:

```env
# Server
PORT=4000

# MySQL
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_mysql_user
DB_PASSWORD=your_mysql_password
DB_NAME=your_database_name

# Authentication
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d

# Password-reset origin
CLIENT_URL=http://localhost:5173

# Administrator seed account
ADMIN_NAME=Herbarium Administrator
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_strong_password

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Groq
GROQ_API_KEY=your_groq_api_key

# Email
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
```

`PORT` defaults to `4000`, `JWT_EXPIRES_IN` defaults to `7d`, and `CLIENT_URL` defaults to `http://localhost:5173`. The database configuration requires `DB_PORT` and currently falls back to `4000` rather than MySQL's default `3306` when it is omitted.

Create `frontend/.env.local` with the backend API prefix:

```env
VITE_API_URL=http://localhost:4000/api
```

Do not commit `.env` or `.env.local` files.

## Database Setup

The repository does not contain a complete, final schema or migration runner. `Backend/models/user.sql` contains a partial users-and-applications schema, but several active controllers require additional tables and columns, including:

- `botanist_applications` fields used by the current application and approval flows
- `botanist_submissions`
- `herbarium_data`

The checked-in SQL currently defines `botanist_applications` with a `user_id` foreign key, while the active `applyAsBotanist` controller inserts directly into that table using applicant fields such as `full_name`, `email`, and `password`. Provision and reconcile the schema to match the controller queries before running the application.

The database configuration also enables SSL by default. A local MySQL instance may require that setting to be adjusted in `Backend/config/db.js`.

## Create the Initial Administrator

After the required tables and columns exist:

```bash
cd Backend
npm run seed
```

The seed script creates the configured account only when an account with that email does not already exist.

## Running Locally

Start the backend:

```bash
cd Backend
npm run dev
```

The API listens at `http://localhost:4000` by default.

Start the frontend in a separate terminal:

```bash
cd frontend
npm run dev
```

Vite normally serves the application at `http://localhost:5173`.

### Package Scripts

Backend:

```bash
npm start    # node server.js
npm run dev  # nodemon server.js
npm run seed # create/configure an administrator
```

Frontend:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## API Routes

Protected routes expect:

```text
Authorization: Bearer <jwt>
```

### Authentication

| Method | Endpoint | Access |
| --- | --- | --- |
| `POST` | `/api/auth/apply` | Public |
| `POST` | `/api/auth/login` | Public |
| `GET` | `/api/auth/me` | JWT |
| `POST` | `/api/auth/forgot-password` | Public |
| `POST` | `/api/auth/reset-password/:token` | Public |

### Public Records

| Method | Endpoint | Access |
| --- | --- | --- |
| `GET` | `/api/plants` | Public |
| `GET` | `/api/plants/:id` | Public |
| `GET` | `/api/herbarium` | Public |
| `PUT` | `/api/herbarium/:id` | Public route registration |
| `POST` | `/api/ai/identify` | Public |

The herbarium update route is registered without authentication middleware in the current source.

### Botanist and Profile

| Method | Endpoint | Access |
| --- | --- | --- |
| `GET` | `/api/botanist/dashboard` | JWT |
| `POST` | `/api/submissions` | JWT; botanist check |
| `POST` | `/api/submissions/draft` | JWT; botanist check |
| `GET` | `/api/submissions/my` | JWT |
| `GET` | `/api/profile/me` | JWT |
| `PUT` | `/api/profile/me` | JWT |
| `PATCH` | `/api/profile/settings` | JWT |

### Administrator

| Method | Endpoint | Access |
| --- | --- | --- |
| `GET` | `/api/admin/applications` | Admin |
| `GET` | `/api/admin/applications/:id` | Admin |
| `PUT` | `/api/admin/applications/:id/approve` | Admin |
| `PUT` | `/api/admin/applications/:id/reject` | Admin |
| `DELETE` | `/api/admin/applications/:id` | Admin |
| `GET` | `/api/admin/users` | Admin |
| `PUT` | `/api/admin/users/:id/deactivate` | Admin |
| `PUT` | `/api/admin/users/:id/activate` | Admin |
| `GET` | `/api/admin/dashboard-stats` | Admin |
| `GET` | `/api/submissions/admin/all` | Admin |
| `PUT` | `/api/submissions/admin/approve/:id` | Admin |
| `PUT` | `/api/submissions/admin/reject/:id` | Admin |

## Frontend Routes

| Route | Access |
| --- | --- |
| `/`, `/home`, `/about`, `/contact`, `/faculty-and-staff` | Public |
| `/listing`, `/family-listing`, `/family-listing/:familyName` | Public |
| `/plant-details/:id` | Public |
| `/login`, `/apply`, `/forgot-password`, `/reset-password/:token` | Public auth flows |
| `/admin/*` | Admin |
| `/botanist/*` | Botanist |

## Workflows

### Botanist Application

1. A visitor submits an application.
2. The application is stored as pending.
3. An administrator approves or rejects it.
4. Approval creates/promotes the botanist account and permits botanist submission routes.
5. Rejection stores review information and can trigger a rejection email.

### Specimen Submission

1. A botanist enters specimen metadata manually or extracts it from a label image.
2. The specimen is uploaded with an optional image.
3. The submission is stored with `pending` status.
4. An administrator approves or rejects the submission.
5. Approved submissions feed the approved-record data used by the herbarium interfaces.

## Authentication and Authorization

- Login verifies credentials with `bcryptjs` and issues a JWT.
- The frontend stores the token and user in `localStorage`.
- Axios attaches the token to subsequent API requests.
- A 401 response other than login clears auth state and redirects to `/login`.
- The backend `protect` middleware validates the JWT and loads the current account state.
- Selected routes use role middleware for admin-only or botanist-only operations.
- Frontend route guards provide additional role-based navigation protection.

## Upload and AI Constraints

- Submission uploads accept JPEG, PNG, and WEBP.
- Submission upload size is limited to 5 MB.
- AI label extraction accepts an uploaded `image` and has a 20 MB limit.
- Submission images are uploaded to the `flora-digitalis/specimens` Cloudinary folder.
- The AI route sends the image to Groq and expects structured botanical metadata in a JSON response.

## Deployment

`frontend/vercel.json` rewrites all frontend paths to `index.html` for React Router.

The backend is not accompanied by a deployment manifest or migration workflow. Configure:

- an externally reachable MySQL database,
- `VITE_API_URL` for the deployed frontend,
- deployed frontend origins in the backend CORS allowlist,
- `PORT`, JWT, SMTP, Cloudinary, and Groq environment variables,
- and HTTPS-compatible database settings.

The CORS configuration currently includes two Vercel frontend origins and `http://localhost:5173`.

## Security Notes

- Passwords are hashed with `bcryptjs`.
- JWT verification is used on protected routes.
- Route logic uses parameterized SQL queries.
- Credentials are loaded from environment variables.
- Keep JWT, database, Cloudinary, Groq, and SMTP credentials out of source control.
- Several routes should be reviewed before production deployment, including the public herbarium update route and the completeness of role checks.

## Testing

No automated test suite is currently configured. The frontend defines lint and build scripts, while the backend currently defines start, development, and administrator-seed scripts only.

Before production use, add tests for:
- authentication and password reset,
- frontend route guards,
- role authorization,
- botanist application approval/rejection,
- submission approval/rejection,
- database migrations and seed data,
- image uploads and AI extraction.

## Contributing

1. Create a feature branch.
2. Make a focused change.
3. Run `npm run lint` and `npm run build` in `frontend`.
4. Verify relevant backend routes against a configured MySQL database.
5. Open a pull request with setup and testing details.

## License

No license is specified in this repository.

## Repository

Hosted at [tayyabaakh/FYP26_Digital-Herbarium](https://github.com/tayyabaakh/FYP26_Digital-Herbarium).
