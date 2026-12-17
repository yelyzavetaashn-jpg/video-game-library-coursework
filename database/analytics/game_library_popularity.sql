-- Кількість користувачів, які додали кожну гру до бібліотеки
SELECT
    g.id,
    g.title,
    COUNT(DISTINCT l.user_id) AS users_count
FROM games g
LEFT JOIN library_games lg ON lg.game_id = g.id
LEFT JOIN libraries l ON l.id = lg.library_id
GROUP BY g.id, g.title
ORDER BY users_count DESC, g.title;