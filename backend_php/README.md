# ServiceFlex PHP Backend

This PHP backend provides a MySQL API for the React frontend.

## Setup

1. Install PHP and MySQL on your machine.
2. Create the database from `schema.sql` or the import file.
   - Using MySQL CLI with schema only:
     ```bash
     mysql -u root -p < schema.sql
     ```
   - Using MySQL CLI with schema + seed data:
     ```bash
     mysql -u root -p < serviceflex_import.sql
     ```
   - Or inside MySQL shell:
     ```sql
     SOURCE /full/path/to/ServiceFlex/backend_php/serviceflex_import.sql;
     ```
3. Update database credentials in `config.php` if needed.
4. Start the PHP server from inside `backend_php`:
   ```bash
   php -S localhost:8000 router.php
   ```

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/services`
- `GET /api/bookings/available-slots`
- `POST /api/bookings`
- `GET /api/bookings`
- `GET /api/bookings/{id}`
- `PATCH /api/bookings/{id}`
- `PATCH /api/bookings/{id}/reschedule`
- `POST /api/bookings/{id}/review`
- `GET /api/admin/bookings` (admin only)
- `GET /api/admin/services` (admin only)

## Seed admin user

Run the helper script from the backend directory to create a default admin user:

```bash
php seed_admin.php
```

The default admin credentials will be:
- Email: `admin@serviceflex.com`
- Password: `admin@123`

## Seed demo data

You can also seed demo users and bookings:

```bash
php seed_data.php
```

This creates the admin account and a demo user (`demo@serviceflex.com` / `demo@123`) with sample bookings.

## React configuration

Set `VITE_API_URL=http://localhost:8000/api` in your `.env` file or use the default URL in `src/services/api.js`.
