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

#### Successful Registration

![Successful registration returning 201 Created](docs/testing/register-success.png)

#### Duplicate Email

![Duplicate email returning 409 Conflict](docs/testing/register-duplicate.png)

#### Registration Validation

![Invalid email returning 400 Bad Request](docs/testing/register-validation.png)

### Login Tests

#### Successful Login

![Successful login returning JWT](docs/testing/login-success.png)

#### Invalid Credentials

![Invalid credentials returning 401 unauthorized](docs/testing/login-invalid.png)

### Article Tests

#### Public Articles Retrieval

![Public GET articles request returning 200 OK](docs/testing/articles-public.png)

#### Unauthorized Article Creation

![Article creation without JWT returning 401 Unauthorized](docs/testing/articles-unauthorized.png)

#### Successful Article Creation

![Authenticated article creation returning 201 Created](docs/testing/article-created.png)

#### Article Validation

![Invalid article data returning 400 Bad Request](docs/testing/article-validation.png)
