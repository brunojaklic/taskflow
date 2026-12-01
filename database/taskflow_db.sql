DROP DATABASE IF EXISTS taskflow_db;
CREATE DATABASE taskflow_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE taskflow_db;

-- 1. Tablica korisnika
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('Admin', 'Member') NOT NULL DEFAULT 'Member',
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tablica zadataka
CREATE TABLE tasks (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT NOT NULL,
    status ENUM('ToDo', 'InProgress', 'Done') NOT NULL DEFAULT 'ToDo',
    priority ENUM('Low', 'Medium', 'High') NOT NULL DEFAULT 'Medium',
    due_date DATE NULL,
    assigned_user_id INT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_tasks_assigned_user
        FOREIGN KEY (assigned_user_id) REFERENCES users(id)
        ON DELETE SET NULL
);

-- 3. Tablica evidencije aktivnosti
CREATE TABLE activity_logs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    task_id INT NULL,
    action VARCHAR(255) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_logs_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_logs_task
        FOREIGN KEY (task_id) REFERENCES tasks(id)
        ON DELETE SET NULL
);

-- ==========================================================
-- TESTNI PODACI (2 korisnika, 6 zadataka, početni logovi)
-- Napomena: Program.cs pri prvom pokretanju automatski pretvara
-- 'SEED_ADMIN' -> BCrypt("Admin123!") i 'SEED_MEMBER' -> BCrypt("Member123!")
-- kako bi prijava demo računa odmah radila bez ručnog generiranja hasha.
-- ==========================================================

INSERT INTO users (full_name, email, password_hash, role, created_at) VALUES
('Marko Novak', 'marko.novak@tvrtka.hr', 'SEED_ADMIN', 'Admin', '2026-11-01 09:00:00'),
('Luka Babić', 'luka.babic@tvrtka.hr', 'SEED_MEMBER', 'Member', '2026-11-01 09:15:00');

INSERT INTO tasks (title, description, status, priority, due_date, assigned_user_id, created_at) VALUES
('Implementacija JWT autentifikacije',
 'Konfigurirati generiranje i validaciju pristupnih tokena na ASP.NET Core Web API poslužitelju.',
 'ToDo', 'High', '2026-11-28', 1, '2026-11-10 10:00:00'),

('Optimizacija SQL upita za izvještaje',
 'Dodati indekse na tablicu aktivnosti radi bržeg dohvaćanja povijesti promjena.',
 'ToDo', 'Medium', '2026-12-02', 2, '2026-11-11 09:20:00'),

('Dizajn relacijske sheme baze podataka',
 'Modeliranje tablica users, tasks i activity_logs u MySQL sustavu uz strane ključeve.',
 'InProgress', 'High', '2026-11-25', 1, '2026-11-12 11:15:00'),

('Responzivno React sučelje i Bootstrap 5 (KV2)',
 'Izrada komponenti Kanban ploče, filtriranja uživo, modala i panela aktivnosti.',
 'InProgress', 'High', '2026-11-24', 2, '2026-11-12 13:00:00'),

('Izrada semantičke HTML5 arhitekture (KV1)',
 'Kreirani osnovni HTML5 dokumenti aplikacije prema W3C i WAI-ARIA standardima.',
 'Done', 'Medium', '2026-11-10', 2, '2026-11-08 14:30:00'),

('Inicijalizacija Git repozitorija i dokumentacije',
 'Postavljanje repozitorija, .gitignore pravila i opisa projekta u Markdown formatu.',
 'Done', 'Low', '2026-11-08', 1, '2026-11-07 16:00:00');

INSERT INTO activity_logs (user_id, task_id, action, created_at) VALUES
(1, 6, 'Kreiranje zadatka (Status: Done)', '2026-11-07 16:05:00'),
(2, 5, 'Promjena statusa u Done', '2026-11-10 14:30:00'),
(1, 1, 'Kreiranje zadatka (Status: ToDo)', '2026-11-10 10:05:00'),
(2, 2, 'Ažuriranje roka izvršenja zadatka', '2026-11-11 09:25:00'),
(1, 3, 'Preuzimanje zadatka i promjena statusa u InProgress', '2026-11-12 11:20:00'),
(2, 4, 'Započet rad na React frontendu (Status: InProgress)', '2026-11-12 13:10:00');