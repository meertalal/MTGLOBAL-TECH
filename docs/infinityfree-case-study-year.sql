-- Adds the optional delivery year to case_studies (matches the
-- Version20261229000000 Doctrine migration, which cannot run on
-- InfinityFree because remote MySQL connections are blocked).
ALTER TABLE case_studies
  ADD COLUMN year VARCHAR(4) DEFAULT NULL AFTER duration;
