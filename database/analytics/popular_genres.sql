-- Найпопулярніші жанри за кількістю ігор
SELECT
    gen.id,
    gen.name,
    COUNT(gg.game_id) AS games_count
FROM genres gen
LEFT JOIN game_genres gg ON gg.genre_id = gen.id
GROUP BY gen.id, gen.name
ORDER BY games_count DESC, gen.name;