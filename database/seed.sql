
-- Тестові користувачі
INSERT INTO users (username, email, password_hash) VALUES
('alex', 'alex@example.com', 'hash_alex'),
('maria', 'maria@example.com', 'hash_maria'),
('daniel', 'daniel@example.com', 'hash_daniel');

-- Каталог ігор
INSERT INTO games (title, developer, release_date, description) VALUES
('The Witcher 3: Wild Hunt', 'CD Projekt Red', '2015-05-19', 'Open-world RPG'),
('Cyberpunk 2077', 'CD Projekt Red', '2020-12-10', 'Open-world action RPG'),
('Minecraft', 'Mojang Studios', '2011-11-18', 'Sandbox game'),
('Stardew Valley', 'ConcernedApe', '2016-02-26', 'Farming simulation'),
('Hollow Knight', 'Team Cherry', '2017-02-24', 'Metroidvania');

-- Жанри
INSERT INTO genres (name) VALUES
('RPG'),
('Action'),
('Sandbox'),
('Simulation'),
('Adventure'),
('Metroidvania');

-- Зв'язок ігор із жанрами
INSERT INTO game_genres (game_id, genre_id) VALUES
(1, 1), (1, 2), (1, 5),
(2, 1), (2, 2),
(3, 3),
(4, 4), (4, 5),
(5, 5), (5, 6);

-- Особисті бібліотеки
INSERT INTO libraries (user_id) VALUES
(1), (2), (3);

-- Ігри в бібліотеках
INSERT INTO library_games (library_id, game_id, status) VALUES
(1, 1, 'completed'),
(1, 2, 'playing'),
(1, 3, 'backlog'),
(2, 1, 'playing'),
(2, 4, 'completed'),
(2, 5, 'backlog'),
(3, 2, 'completed'),
(3, 3, 'playing');

-- Відгуки
INSERT INTO reviews (user_id, game_id, rating, comment) VALUES
(1, 1, 10, 'Amazing game!'),
(1, 2, 8, 'Great world and story'),
(2, 1, 9, 'Excellent RPG'),
(2, 4, 10, 'Very relaxing'),
(3, 2, 9, 'Enjoyed the gameplay');
