-- Розподіл ігор у бібліотеках за статусами
SELECT
    status,
    COUNT(*) AS games_count
FROM library_games
GROUP BY status
ORDER BY games_count DESC;