# MERN JWT Authentication - Beginner Backend

This is a simple CommonJS Express + MongoDB backend for the JWT Authentication exercise.

## 1. Install

Open a terminal inside this folder:

```bash
npm install
```

## 2. Environment file

Copy `.env.example` and rename the copy to `.env`.

Update `MONGO_URI` if you use MongoDB Atlas. Keep `.env` private and do not push it to GitHub.

Generate a strong JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Paste the generated value into `JWT_SECRET`.

## 3. Run the backend

```bash
npm run dev
```

Test:

- `GET http://localhost:5000/health`

## 4. Create the admin

Make sure the ADMIN values in `.env` are correct, then run:

```bash
npm run create-admin
```

After the admin is created, remove `ADMIN_PASSWORD` from `.env`.

## 5. API routes

| Method | URL | Access |
|---|---|---|
| GET | `/health` | Public |
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/auth/logout` | Logged in |
| GET | `/api/auth/me` | Logged in |
| GET | `/api/users` | ADMIN |
| GET | `/api/users/:id` | Own profile or ADMIN |
| PATCH | `/api/users/:id` | Own profile or ADMIN |
| DELETE | `/api/users/:id` | ADMIN |

## 6. Example register body

```json
{
  "name": "Arun Kumar",
  "email": "arun@example.com",
  "password": "Secure@123",
  "age": 24
}
```

Registration always creates a USER. The backend ignores any `role` supplied in the registration body.

## 7. Example login body

```json
{
  "email": "arun@example.com",
  "password": "Secure@123"
}
```

After login, Postman should store the `token` cookie. Use the same Postman cookie session for protected requests. The JWT is not returned in the response body.

## Notes

- Passwords are hashed with bcrypt before saving.
- The JWT is stored in an httpOnly cookie.
- In development, `secure` is false so localhost HTTP works. It becomes true in production.
- This is a beginner learning implementation. Review the exercise's 41 Postman test cases before submission.
