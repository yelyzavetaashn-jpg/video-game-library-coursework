# Аналітичні SQL-запити

У проєкті реалізовано п'ять аналітичних SQL-запитів для отримання статистики про відеоігри, жанри, користувацькі бібліотеки та оцінки.

## 1. Ігри з найвищим середнім рейтингом

**Файл:** `database/analytics/top_rated_games.sql`

**Мета:** визначити ігри з найвищим середнім рейтингом користувачів.

```sql
SELECT
    g.id,
    g.title,
    ROUND(AVG(r.rating), 2) AS average_rating,
    COUNT(r.id) AS reviews_count
FROM games g
JOIN reviews r ON r.game_id = g.id
GROUP BY g.id, g.title
ORDER BY average_rating DESC, reviews_count DESC;
```

**Пояснення:**
- `JOIN` об'єднує таблиці `games` та `reviews`.
- `AVG()` обчислює середню оцінку гри.
- `ROUND()` округлює рейтинг до двох знаків після коми.
- `COUNT()` підраховує кількість відгуків.
- `GROUP BY` групує результати за грою.
- `ORDER BY` сортує ігри за середнім рейтингом у спадному порядку.

**Результат:** ідентифікатор гри, назва, середній рейтинг та кількість відгуків.

## 2. Найпопулярніші жанри

**Файл:** `database/analytics/popular_genres.sql`

**Мета:** визначити жанри, до яких належить найбільша кількість ігор.

```sql
SELECT
    gen.id,
    gen.name,
    COUNT(gg.game_id) AS games_count
FROM genres gen
LEFT JOIN game_genres gg ON gg.genre_id = gen.id
GROUP BY gen.id, gen.name
ORDER BY games_count DESC, gen.name;
```

**Пояснення:**
- `LEFT JOIN` дозволяє включити до результату навіть жанри, до яких ще не додано ігор.
- `COUNT()` підраховує кількість ігор кожного жанру.
- `GROUP BY` групує записи за жанром.
- `ORDER BY` сортує жанри за кількістю ігор у спадному порядку.

**Результат:** ідентифікатор жанру, його назва та кількість пов'язаних ігор.

## 3. Кількість користувачів, які додали кожну гру

**Файл:** `database/analytics/game_library_popularity.sql`

**Мета:** визначити, скільки різних користувачів додали кожну гру до своєї бібліотеки.

```sql
SELECT
    g.id,
    g.title,
    COUNT(DISTINCT l.user_id) AS users_count
FROM games g
LEFT JOIN library_games lg ON lg.game_id = g.id
LEFT JOIN libraries l ON l.id = lg.library_id
GROUP BY g.id, g.title
ORDER BY users_count DESC, g.title;
```

**Пояснення:**
- Таблиця `games` об'єднується з `library_games` та `libraries`.
- `LEFT JOIN` дозволяє показати також ігри, які ще ніхто не додав.
- `COUNT(DISTINCT l.user_id)` підраховує унікальних користувачів.
- `GROUP BY` групує записи за грою.
- `ORDER BY` сортує ігри за кількістю користувачів у спадному порядку.

**Результат:** ідентифікатор гри, назва та кількість користувачів, які додали її до бібліотеки.

## 4. Ігри, які найчастіше додають до бібліотек

**Файл:** `database/analytics/most_added_games.sql`

**Мета:** визначити ігри з найбільшою кількістю додавань до користувацьких бібліотек.

```sql
SELECT
    g.id,
    g.title,
    COUNT(lg.game_id) AS additions_count
FROM games g
JOIN library_games lg ON lg.game_id = g.id
GROUP BY g.id, g.title
ORDER BY additions_count DESC, g.title;
```

**Пояснення:**
- `JOIN` об'єднує ігри з записами про їх додавання до бібліотек.
- `COUNT()` підраховує загальну кількість додавань кожної гри.
- `GROUP BY` групує записи за грою.
- `ORDER BY` сортує ігри за кількістю додавань у спадному порядку.

**Результат:** ідентифікатор гри, назва та загальна кількість додавань.

## 5. Розподіл ігор у бібліотеках за статусами

**Файл:** `database/analytics/library_status_distribution.sql`

**Мета:** отримати статистику щодо статусів ігор у користувацьких бібліотеках.

```sql
SELECT
    status,
    COUNT(*) AS games_count
FROM library_games
GROUP BY status
ORDER BY games_count DESC;
```

**Пояснення:**
- `COUNT(*)` підраховує кількість ігор із кожним статусом.
- `GROUP BY` групує записи за статусом.
- `ORDER BY` сортує статуси за кількістю ігор у спадному порядку.

У проєкті використовуються такі статуси:
- `backlog` — гра запланована до проходження;
- `playing` — гра проходиться;
- `completed` — гру пройдено;
- `dropped` — проходження гри припинено.

**Результат:** статус гри та кількість ігор із цим статусом.

## Висновок

Реалізовані аналітичні запити дозволяють отримувати статистику про популярність ігор і жанрів, активність користувачів, рейтинги та стан проходження ігор. Для цього використовуються агрегатні функції `COUNT()` і `AVG()`, групування `GROUP BY`, сортування `ORDER BY` та об'єднання таблиць за допомогою `JOIN` і `LEFT JOIN`.