-- Ігри, які найчастіше додають до бібліотек
SELECT
    g.id,
    g.title,
    COUNT(lg.game_id) AS additions_count
FROM games g
JOIN library_games lg ON lg.game_id = g.id
GROUP BY g.id, g.title
ORDER BY additions_count DESC, g.title;