-- Upgrade script for EXISTING InfinityFree databases.
-- Run once in phpMyAdmin after deploying the updated API.
-- Safe to run on an existing database; new columns/tables only.

-- Home services catalog + per-service home fields (services table)
CREATE TABLE IF NOT EXISTS home_services (
  id INT UNSIGNED AUTO_INCREMENT NOT NULL,
  title VARCHAR(120) NOT NULL,
  description VARCHAR(500) NOT NULL,
  image VARCHAR(255) DEFAULT '' NOT NULL,
  image_alt VARCHAR(255) DEFAULT '' NOT NULL,
  link_url VARCHAR(255) DEFAULT '/services' NOT NULL,
  sort_order INT DEFAULT 0 NOT NULL,
  is_active TINYINT DEFAULT 1 NOT NULL,
  created_at DATETIME NOT NULL,
  updated_at DATETIME NOT NULL,
  INDEX idx_home_services_sort (sort_order),
  INDEX idx_home_services_active (is_active),
  PRIMARY KEY (id)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci ENGINE = InnoDB;

ALTER TABLE services
  ADD COLUMN show_on_home TINYINT DEFAULT 0 NOT NULL AFTER is_published,
  ADD COLUMN home_short_text VARCHAR(500) DEFAULT NULL AFTER description,
  ADD COLUMN home_order INT DEFAULT NULL AFTER home_short_text;

CREATE INDEX idx_services_home_show ON services (show_on_home, is_published);
CREATE INDEX idx_services_home_order ON services (home_order);

-- Seed home_services from existing services (preserves publish state)
INSERT INTO home_services (title, description, image, image_alt, link_url, sort_order, is_active, created_at, updated_at)
SELECT title, LEFT(description, 500), image, image_alt,
       CONCAT('/services/', slug), sort_order, is_published, NOW(), NOW()
FROM services;

-- Case study metrics/duration columns (see also infinityfree-case-study-metrics.sql)
ALTER TABLE case_studies
  ADD COLUMN duration VARCHAR(80) DEFAULT '' NOT NULL,
  ADD COLUMN results_metrics JSON DEFAULT NULL;
