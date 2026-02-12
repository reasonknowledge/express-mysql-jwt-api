-- =============================================
-- Base de données : students
-- Description : Structure pour Express.js MySQL JWT API
-- Tables : admins, students
-- =============================================

-- Créer la base de données si elle n'existe pas
CREATE DATABASE IF NOT EXISTS students
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE students;

-- =============================================
-- Table : admins
-- Description : Stocke les informations des administrateurs
-- =============================================
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL COMMENT 'Nom de l\'administrateur',
    email VARCHAR(100) NOT NULL COMMENT 'Email unique de l\'admin',
    pass VARCHAR(255) NOT NULL COMMENT 'Mot de passe haché avec bcrypt',
    role VARCHAR(10) DEFAULT 'admin' COMMENT 'Rôle de l\'utilisateur',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Date de création',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Date de dernière modification',
    
    -- Contraintes
    UNIQUE KEY uk_admins_email (email),
    INDEX idx_admins_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Table des administrateurs du système';

-- =============================================
-- Table : students
-- Description : Stocke les informations des étudiants
-- =============================================
CREATE TABLE IF NOT EXISTS students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(50) NOT NULL COMMENT 'Nom de famille de l\'étudiant',
    prenom VARCHAR(50) NOT NULL COMMENT 'Prénom de l\'étudiant',
    email VARCHAR(100) NOT NULL COMMENT 'Email unique de l\'étudiant',
    filiere VARCHAR(100) NOT NULL COMMENT 'Filière d\'étude (ex: Informatique)',
    annee YEAR NOT NULL COMMENT 'Année scolaire (format: YYYY)',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Date de création',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Date de dernière modification',
    
    -- Contraintes
    UNIQUE KEY uk_students_email (email),
    INDEX idx_students_email (email),
    INDEX idx_students_filiere (filiere)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
COMMENT='Table des étudiants inscrits';

-- =============================================
-- Notes importantes
-- =============================================

-- 1. Le mot de passe doit être haché avec bcrypt avant insertion
--    Exemple Node.js : await bcrypt.hash('password123', 10)

-- 2. Pour réinitialiser la base (ATTENTION: supprime toutes les données)
--    DROP TABLE IF EXISTS students, admins;
--    Puis réexécuter ce script

-- 3. Sauvegarde recommandée avant modifications majeures
--    mysqldump -u root -p students > backup_students_YYYYMMDD.sql
