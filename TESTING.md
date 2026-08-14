| Endpoint              | Test                 | Expected                    | Result  |
| --------------------- | -------------------- | --------------------------- | ------- |
| `POST /auth/register` | Valid registration   | `201 Created`               | ✅ Pass |
| `POST /auth/register` | Duplicate email      | `409 Conflict`              | ✅ Pass |
| `POST /auth/register` | Invalid email        | `400 Bad Request`           | ✅ Pass |
| `POST /auth/login`    | Valid credentials    | `200 OK` + JWT              | ✅ Pass |
| `POST /auth/login`    | Invalid credentials  | `401 Unauthorized`          | ✅ Pass |
| `GET /articles`       | No authentication    | `200 OK` + list of articles | ✅ Pass |
| `POST /articles`      | No JWT               | `401 Unauthorized`          | ✅ Pass |
| `POST /articles`      | Valid JWT            | `201 Created`               | ✅ Pass |
| `POST /articles`      | Invalid article data | `400 Bad Request`           | ✅ Pass |
| Invalid Route         | Unknown endpoint     | `404 Not Found`             | ✅ Pass |
| Invalid JSON          | Malformed request    | `400 Bad Request`           | ✅ Pass |

## Evidence of Testing

### Registration Tests

![Successful registration](docs/testing/register-success.png)
![Duplicate email error](docs/testing/register-duplicate.png)
![Invalid email error](docs/testing/register-validation.png)

### Login Tests

![Successful login](docs/testing/login-success.png)
![Invalid credentials error](docs/testing/login-invalid.png)

### Article Tests

![Articles list](docs/testing/articles-public.png)
![Unauthorized article creation](docs/testing/articles-unauthorized.png)
![Successful article creation](docs/testing/articles-success.png)
