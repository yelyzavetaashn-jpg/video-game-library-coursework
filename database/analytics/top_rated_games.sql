-- Ігри з найвищим середнім рейтингом
SELECT
    g.id,
    g.title,
    ROUND(AVG(r.rating), 2) AS average_rating,
    COUNT(r.id) AS reviews_count
FROM games g
JOIN reviews r ON r.game_id = g.id
GROUP BY g.id, g.title
ORDER BY average_rating DESC, reviews_count DESC;