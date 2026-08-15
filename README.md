# Development Platforms Course Assignment - News API

A REST API for a simple news platform built as part of the Development Platforms course assignment.

The API allows users to register and log in, view published articles, and submit new artilces when authenticated.

## Features

- User registration
- Secure password hashing with bcrypt
- User login
- JWT authentication
- Public article retrieval
- Protected article creation
- MySQL database integration
- Parameterised SQL queries
- Request validation
- Consistent error hadnling and HTTP status codes

## Technology Stack

- Node.js
- Express.js
- TypeScript
- MySQL
- mysql2
- bcrypt
- JSON Web Tokens (JWT)
- dotenv
- Postman for API testing

## Project Structure

```text
src/
├── middleware/
│ ├── auth.ts
├── routes/
│ ├── articles.ts
│ ├── auth.ts
├── db.ts
└── server.ts

database/
└── news_platform.sql

docs/
└── testing/

.env.example
.gitignore
AI-log.md
TESTING.md
package-lock.json
package.json
tsconfig.json
README.md
```

## API Endpoints

### Register User

POST /auth/register

Example Request Body:

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

A successful registration returns:

201 Created

Passwords are hashed with bcrypt before being stored in the database.

### Login User

POST /auth/login

Example Request Body:

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

A successful login returns a JWT:

```json
{
  "message": "Login successful",
  "token": "..."
}
```

The token expires after 1 hour and should be included in the Authorization header for protected routes.

### Get All Articles

GET /articles

This route is public and does not require authentication.

A successful request returns:

200 OK

with an array of articles.

### Create New Article

POST /articles

This route is protected and requires a valid JWT.

The token must be sent using the Authorization header:

Authorization: Bearer <token>

Example Request Body:

```json
{
  "title": "New Article Title",
  "body": "This is the content of the new article.",
  "category": "Technology"
}
```

A successful request returns:

201 Created

The authenticated user's ID is taken from the verified JWT and stored as the article's
submitted_by value.

## Validation

The API performs basic validation on incoming data.

Registration includes checks for:

- Required fields (email, password)
- Correct data types
- Non-empty values
- Valid email format
- Minimum password length (8 characters)

Article creation includes checks for:

- Required fields (title, body, category)
- Correct data types
- Non-empty values
- Maximum title length (255 characters)
- Maximum category length (100 characters)

Malformed JSON requests return a 400 Bad Request response.

## Authentication

Passwords are never stored as plain text.

During registration passwords are hashed using bcrypt.

During login:

1. The user is retrieved from the database using their email.
2. bcrypt compares the submitted password with the stored password hash.
3. A JWT is generated when the credentials are valid.
4. Protected routes verify the HWT using authencation middleware.

Invalid, missing, malformed or expired tokens return a 401 Unauthorized response.

## Database

The project uses a MySQL database named:

`news_platform`

It contains two required tables:

### Users

```text
users
├── id
├── email
├── password_hash
└── created_at
```

### Articles

```text
articles
├── id
├── title
├── body
├── category
├── submitted_by
└── created_at
```

submitted_by is a foreign key referencing users.id, creating a one-to-many
relationship between users and articles.

A structure-only database export is available at

`database/news_platform.sql`

## SQL Injection Prevention

User-controlled values are never concatenated directly into SQL strings.

Database operations use parameterised queries with placeholders:

```typescript
await db.execute("INSERT INTO users (email, password_hash) VALUES (?, ?)", [
  trimmedEmail,
  passwordHash,
]);
```

This helps prevent SQL injection attacks.

## Environment Variables

Create a `.env` file in the project root.

An example is provided in `.env.example`.

The real `.env` file is excluded from Git and should never be committed.

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

Create the MySQL database using the provided SQL export, or create the required tables manually.

Create a `.env` file based on `.env.example` and add your local database credentials and JWT secret.

## Running the project

Run the API in development mode:

```bash
npm run dev
```

The default develoment address is:

http://localhost:3000

Build the TypeScript project:

```bash
npm run build
```

Run the compiled version:

```bash
npm start
```

The server checks that a MySQL connection can be established before it begins
listening for requests.

## Error Handling

The API uses the HTTP status codes appropriate to each situation, including:

| Status | Meaning                               |
| ------ | ------------------------------------- |
| `200`  | Successful request                    |
| `201`  | Resource created successfully         |
| `400`  | Invalid request or validation error   |
| `401`  | Missing or invalid authentication     |
| `404`  | Route not found                       |
| `409`  | Resource conflicts with existing data |
| `500`  | Internal server or database error     |

Unexpected errors are logged on the server while clients receive a generic error response.

## Testing

The API was manually tested end-to-end using Postman.

Testing included:

- Successful user registration
- Duplicate email handling
- Registration validation
- Successful and unsuccessful login
- JWT generation
- Public article retrieval
- Protected article creation
- Missing JWT
- Invalid JWT
- Malformed Authorization header
- Article validation
- Unknown routes
- Malformed JSON

Testing results and screenshots are documented in:

`TESTING.md`

The TypeScript project was also verified using:

```bash
npm run build
```

and the compiled API was tested using"

```bash
npm start
```
