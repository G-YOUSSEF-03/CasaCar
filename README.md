# CasaCar

<img src="../CASACAR/frontend/src/assets/images/casacar-logo.png" alt="Cipher Logo" width="60" height="60" />

CasaCar is a full-stack car rental platform built for the Moroccan market. It combines a public booking website for customers with a complete administration dashboard for managing vehicles, agencies, reservations, offers, payments, reviews and users.

The project is split into two applications:

- **`backend/`** - Laravel 12 REST API with token authentication (Laravel Sanctum).
- **`frontend/`** - React 19 single-page application powered by Vite and Tailwind CSS.

---

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend setup](#backend-setup)
  - [Frontend setup](#frontend-setup)
- [Demo accounts](#demo-accounts)
- [API overview](#api-overview)
- [Available scripts](#available-scripts)
- [Troubleshooting](#troubleshooting)
- [License](#license)

---

## Features

### Client application

- Browse the available vehicle catalogue with search, category filters and sorting.
- View detailed vehicle pages with specifications, photo gallery and customer reviews.
- Create an account, sign in and keep a persisted session.
- Add or remove vehicles from a personal favourites list.
- Book a vehicle: choose pickup/return agencies, dates, options and payment method.
- Download a PDF summary of a reservation.
- Browse current promotions, agencies and company information.

### Administration dashboard

- KPI dashboard with reservations, revenue, popular vehicles and evolution charts.
- Full CRUD for vehicles, including image galleries.
- Full CRUD for agencies, categories and offers.
- Reservation management with statuses, payment methods and printable summaries.
- Client user management.
- Payment and review moderation.
- Application settings pages.

### API and security

- Token-based authentication using Laravel Sanctum.
- Role-based access control (`admin` middleware).
- Form request validation for authentication, reservations, reviews and all admin resources.
- Image uploads stored on the public Laravel disk.
- Database seeders with realistic Moroccan agency and vehicle data.

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, Vite 8, React Router 7, Tailwind CSS 4, Lucide icons, Axios, jsPDF |
| Backend | PHP 8.2+, Laravel 12, Laravel Sanctum 4, Eloquent ORM |
| Database | SQLite by default, MySQL/MariaDB compatible |
| Tooling | ESLint, Vite build pipeline, PHPUnit, Laravel Pint |

---

## Project structure

```text
CASACAR/
├── backend/                  Laravel API
│   ├── app/
│   │   ├── Http/Controllers/ API and admin controllers
│   │   ├── Http/Requests/    Form request validation
│   │   ├── Http/Middleware/   Admin access middleware
│   │   └── Models/            Eloquent models
│   ├── database/
│   │   ├── migrations/        Database schema
│   │   └── seeders/           Demo data
│   ├── routes/api.php         API routes
│   └── tests/                 Feature and unit tests
├── frontend/                 React SPA
│   ├── public/                Static public assets
│   └── src/
│       ├── components/        Shared, client and admin UI components
│       ├── context/           Authentication and favourites state
│       ├── hooks/             Reusable data hooks
│       ├── layouts/           Client and admin layouts
│       ├── pages/             Route screens
│       ├── routes/            Route definitions and guards
│       └── services/          API clients and normalizers
└── README.md
```

---

## Getting started

### Prerequisites

Make sure the following tools are installed:

- **PHP 8.2+** with the `pdo_sqlite` (or `pdo_mysql`) and `gd` extensions.
- **Composer 2**
- **Node.js 20+** and **npm**
- **Git**

> On Windows, PHP and Composer may not be in the global `PATH`. Use the full path to `php.exe` from Laragon, XAMPP or WAMP, or add PHP to your `PATH`.

### Backend setup

```bash
cd backend

# Install PHP dependencies
composer install

# Create the environment file and application key
copy .env.example .env   # Windows
# cp .env.example .env   # macOS / Linux
php artisan key:generate

# Create the SQLite database (skip if you prefer MySQL)
type nul > database\database.sqlite   # Windows
# touch database/database.sqlite      # macOS / Linux

# Run migrations and seed demo data
php artisan migrate:fresh --seed

# Create the public storage symlink for uploaded images
php artisan storage:link

# Start the API on http://127.0.0.1:8000
php artisan serve
```

The default `.env.example` uses SQLite. To use MySQL instead, create a database and update these variables in `backend/.env`:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=casacar
DB_USERNAME=root
DB_PASSWORD=
```

The seeder creates agencies, categories, vehicles, offers and the demo accounts listed below.

### Frontend setup

```bash
cd frontend

# Install JavaScript dependencies
npm install

# Create the environment file
copy .env.example .env   # Windows
# cp .env.example .env   # macOS / Linux

# Start the development server on http://localhost:5173
npm run dev
```

`VITE_API_BASE_URL` must point to the Laravel API, for example:

```dotenv
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

The frontend automatically creates the storage URLs for uploaded images. Keep `php artisan storage:link` executed in the backend so images are publicly accessible.

---

## Demo accounts

After running `php artisan migrate:fresh --seed`, you can sign in with:

| Role | Email | Password |
| --- | --- | --- |
| Administrator | `admin@casacar.ma` | `password` |
| Client | `client@casacar.ma` | `password` |

The administration dashboard is available at `/admin/dashboard` after signing in as an administrator. Clients are redirected to `/home`.

---

## API overview

All endpoints are prefixed with `/api`.

### Public endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/register` | Create a client account |
| `POST` | `/login` | Sign in and receive a Sanctum token |
| `GET` | `/cars` | List vehicles |
| `GET` | `/cars/{id}` | Vehicle details, reviews and rating summary |
| `GET` | `/categories` | List vehicle categories |
| `GET` | `/agencies` | List agencies |
| `GET` | `/agencies/{id}` | Agency details |
| `GET` | `/offers` | List active offers |

### Authenticated client endpoints

Send the token as `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/user` | Current user |
| `POST` | `/logout` | Revoke the current token |
| `GET` | `/favorites` | List favourites |
| `POST` | `/favorites/{car}` | Add a favourite |
| `DELETE` | `/favorites/{car}` | Remove a favourite |
| `GET` | `/reservations` | List the user's reservations |
| `POST` | `/reservations` | Create a reservation |
| `GET` | `/reservations/{id}` | Reservation details |
| `POST` | `/reviews` | Create or update a vehicle review |
| `DELETE` | `/reviews/{car}` | Delete the user's review |

### Administrator endpoints

These routes require an authenticated user with the `admin` role.

| Endpoint | Description |
| --- | --- |
| `/admin/dashboard` | Dashboard statistics |
| `/admin/cars` | Manage vehicles |
| `/admin/categories` | Manage categories |
| `/admin/agencies` | Manage agencies |
| `/admin/offers` | Manage offers |
| `/admin/reservations` | Manage reservations |
| `/admin/users` | Manage users |
| `/admin/payments` | Manage payments |
| `/admin/reviews` | Manage reviews |

Standard Laravel `apiResource` routes are used for CRUD operations.

---

## Available scripts

### Frontend (`frontend/`)

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle in `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Backend (`backend/`)

| Command | Description |
| --- | --- |
| `php artisan serve` | Start the API server |
| `php artisan migrate:fresh --seed` | Rebuild the database with demo data |
| `php artisan test` | Run the PHPUnit test suite |
| `./vendor/bin/pint` | Format PHP code |

---

## Troubleshooting

- **Images return 404** - Run `php artisan storage:link` in `backend/`, then verify `storage/app/public` is writable.
- **CORS or network errors from the SPA** - Confirm `VITE_API_BASE_URL` matches the running API URL and restart `npm run dev` after changing `.env`.
- **`php` or `composer` not recognised** - Use the full executable paths or add the PHP/Composer directories to your system `PATH`.
- **Database is empty after setup** - Run `php artisan migrate:fresh --seed`. The seeders create agencies before vehicles and offers.
- **Port already in use** - Start Laravel with `php artisan serve --port=8001` and update `VITE_API_BASE_URL` accordingly.

---

## License

This project was developed for educational purposes. The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).
