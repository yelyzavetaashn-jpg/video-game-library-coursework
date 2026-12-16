
-- Пошук ігор за назвою
CREATE INDEX idx_games_title
ON games(title);

-- Пошук відгуків за грою
CREATE INDEX idx_reviews_game_id
ON reviews(game_id);

-- Пошук ігор у бібліотеці за статусом
CREATE INDEX idx_library_games_status
ON library_games(status);
