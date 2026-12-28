-- Adds Timeline (duration) and Results / Impact metrics to case_studies.
-- Run once in phpMyAdmin on the InfinityFree database after deploying the
-- updated API. Safe to run on an existing database; columns are new.

ALTER TABLE case_studies
  ADD COLUMN duration VARCHAR(80) NOT NULL DEFAULT '' AFTER results,
  ADD COLUMN results_metrics JSON DEFAULT NULL AFTER duration;
