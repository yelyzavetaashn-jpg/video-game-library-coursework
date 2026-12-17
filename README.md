# Video Game Library

## Опис проєкту

**Video Game Library** — це REST API для системи керування особистою бібліотекою відеоігор.

Застосунок дозволяє користувачам створювати облікові записи, переглядати каталог ігор, керувати жанрами, додавати ігри до власної бібліотеки, змінювати їхній статус та залишати відгуки й оцінки.

Проєкт розроблено як курсову роботу з дисципліни баз даних.

**Команда:** індивідуальний проєкт.

## Технологічний стек

- **Мова програмування:** JavaScript (Node.js 22).
- **Серверний фреймворк:** Express.js 5.
- **База даних:** PostgreSQL 17.
- **Робота з SQL:** бібліотека `pg` (node-postgres), без використання ORM.
- **Хешування паролів:** bcryptjs.
- **Тестування:** Vitest та Supertest.
- **Контейнеризація:** Docker, Docker Compose.
- **Керування конфігурацією:** dotenv.

## Основні можливості

- Реєстрація та керування користувачами.
- Створення, перегляд, оновлення та видалення ігор.
- Керування жанрами.
- Зв'язування ігор із жанрами (багато-до-багатьох).
- Створення особистої бібліотеки для кожного користувача.
- Додавання та видалення ігор із бібліотеки.
- Зміна статусу гри: `backlog`, `playing`, `completed`, `dropped`.
- Створення, перегляд, оновлення та видалення відгуків.
- Перевірка коректності вхідних даних.
- Аналітичні SQL-запити для отримання статистики.

## Налаштування та встановлення

### 1. Клонування репозиторію

```bash
git clone https://github.com/yelyzavetaashn-jpg/video-game-library-coursework.git
cd video-game-library-coursework
```

### 2. Налаштування змінних середовища

Створіть файл `.env` на основі прикладу:

```bash
cp .env.example .env
```

Приклад конфігурації:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5433
DB_NAME=video_game_library
DB_USER=postgres
DB_PASSWORD=postgres
```

### 3. Встановлення залежностей

```bash
npm install
```

### 4. Запуск бази даних

Для запуску PostgreSQL у Docker виконайте:

```bash
docker compose up -d db
```

Схема бази даних та початкові дані зберігаються у каталозі `database/`:

- `schema.sql` — створення таблиць та обмежень.
- `seed.sql` — початкові дані.
- `indexes.sql` — створення індексів.

## Запуск застосунку

### Локальний запуск

```bash
npm run dev
```

Сервер буде доступний за адресою:

`http://localhost:3000`

Перевірка стану сервера:

```bash
curl http://localhost:3000/health
```

### Запуск через Docker Compose

Для збирання образу та запуску застосунку разом із базою даних:

```bash
docker compose up --build -d
```

Перевірити стан контейнерів:

```bash
docker compose ps
```

Переглянути журнали застосунку:

```bash
docker compose logs app
```

Зупинити контейнери:

```bash
docker compose down
```

## Запуск тестів

Запустити всі автоматизовані тести:

```bash
npm run test:run
```

Запустити тести в режимі спостереження:

```bash
npm test
```

Запустити окремий тестовий файл:

```bash
npx vitest run tests/users.test.js
```

Тестові файли розташовані в каталозі `tests/`. Вони перевіряють роботу API та взаємодію з PostgreSQL.

Для виконання тестів база даних має бути доступна на налаштованому порту.

## Структура проєкту

```text
video-game-library-coursework/
│
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   ├── indexes.sql
│   └── analytics/
│
├── docs/
│
├── queries/
│
├── scripts/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── repositories/
│   ├── routes/
│   ├── services/
│   ├── app.js
│   └── server.js
│
├── tests/
│
├── .env.example
├── .gitignore
├── .dockerignore
├── Dockerfile
├── docker-compose.yml
├── package.json
└── README.md
```

**Призначення основних каталогів:**

- `database/` — SQL-скрипти створення схеми, початкових даних, індексів та аналітичних запитів.
- `docs/` — документація проєкту та бази даних.
- `queries/` — додаткові SQL-запити.
- `scripts/` — допоміжні скрипти.
- `src/config/` — конфігурація підключення до PostgreSQL.
- `src/controllers/` — обробка HTTP-запитів та формування відповідей.
- `src/repositories/` — SQL-запити та взаємодія з базою даних.
- `src/routes/` — визначення API-маршрутів.
- `src/services/` — бізнес-логіка та перевірка вхідних даних.
- `tests/` — автоматизовані тести API.

## API та приклади використання

Усі API-маршрути використовують префікс `/api`.

### Користувачі

| Метод | Endpoint | Призначення |
|---|---|---|
| POST | `/api/users` | Створити користувача |
| GET | `/api/users` | Отримати всіх користувачів |
| GET | `/api/users/:id` | Отримати користувача |
| PUT | `/api/users/:id` | Оновити користувача |
| DELETE | `/api/users/:id` | Видалити користувача |

Приклад реєстрації:

```bash
curl -X POST http://localhost:3000/api/users \
-H "Content-Type: application/json" \
-d '{"username":"player123","email":"player@example.com","password":"password123"}'
```

### Ігри

| Метод | Endpoint | Призначення |
|---|---|---|
| POST | `/api/games` | Створити гру |
| GET | `/api/games` | Отримати всі ігри |
| GET | `/api/games/:id` | Отримати гру |
| PUT | `/api/games/:id` | Оновити гру |
| DELETE | `/api/games/:id` | Видалити гру |

### Жанри

| Метод | Endpoint | Призначення |
|---|---|---|
| POST | `/api/genres` | Створити жанр |
| GET | `/api/genres` | Отримати всі жанри |
| GET | `/api/genres/:id` | Отримати жанр |
| PUT | `/api/genres/:id` | Оновити жанр |
| DELETE | `/api/genres/:id` | Видалити жанр |

### Зв'язки між іграми та жанрами

| Метод | Endpoint | Призначення |
|---|---|---|
| GET | `/api/games/:gameId/genres` | Отримати жанри гри |
| GET | `/api/genres/:genreId/games` | Отримати ігри жанру |
| POST | `/api/games/:gameId/genres` | Додати жанр до гри |
| DELETE | `/api/games/:gameId/genres/:genreId` | Видалити зв'язок |

Приклад додавання жанру:

```bash
curl -X POST http://localhost:3000/api/games/1/genres \
-H "Content-Type: application/json" \
-d '{"genreId":1}'
```

### Особисті бібліотеки

| Метод | Endpoint | Призначення |
|---|---|---|
| GET | `/api/users/:userId/library` | Отримати бібліотеку користувача |
| GET | `/api/users/:userId/library/games` | Отримати ігри бібліотеки |
| POST | `/api/users/:userId/library/games` | Додати гру |
| PUT | `/api/users/:userId/library/games/:gameId` | Змінити статус гри |
| DELETE | `/api/users/:userId/library/games/:gameId` | Видалити гру |

Приклад додавання гри до бібліотеки:

```bash
curl -X POST http://localhost:3000/api/users/1/library/games \
-H "Content-Type: application/json" \
-d '{"gameId":1}'
```

### Відгуки

| Метод | Endpoint | Призначення |
|---|---|---|
| POST | `/api/users/:userId/reviews` | Створити відгук |
| GET | `/api/games/:gameId/reviews` | Отримати відгуки гри |
| GET | `/api/users/:userId/reviews` | Отримати відгуки користувача |
| PUT | `/api/users/:userId/reviews/:reviewId` | Оновити відгук |
| DELETE | `/api/users/:userId/reviews/:reviewId` | Видалити відгук |

Приклад створення відгуку:

```bash
curl -X POST http://localhost:3000/api/users/1/reviews \
-H "Content-Type: application/json" \
-d '{"gameId":1,"rating":9,"comment":"Great game!"}'
```

## Аналітичні запити

У каталозі `database/analytics/` розташовані SQL-запити для аналізу даних:

1. `top_rated_games.sql` — ігри з найвищим середнім рейтингом.
2. `popular_genres.sql` — популярність жанрів за кількістю ігор.
3. `game_library_popularity.sql` — кількість користувачів, які додали кожну гру до бібліотеки.
4. `most_added_games.sql` — найчастіше додавані до бібліотек ігри.
5. `library_status_distribution.sql` — розподіл ігор за статусами в бібліотеках.

Детальні пояснення запитів наведені в `docs/queries.md`.

## Документація бази даних

Документація структури бази даних, таблиць, зв'язків та рішень щодо проєктування наведена у файлі `docs/schema.md`.

## Безпека та обмеження

- Паролі зберігаються у вигляді хешів за допомогою bcryptjs.
- Для SQL-запитів використовуються параметризовані значення.
- Вхідні дані перевіряються перед виконанням операцій.
- Для оцінок ігор встановлено обмеження від 1 до 10.
- Один користувач може залишити лише один відгук на конкретну гру.
- Статус гри в бібліотеці обмежений визначеним набором значень.
