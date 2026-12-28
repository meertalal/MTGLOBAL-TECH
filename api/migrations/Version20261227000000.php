<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261227000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add duration (timeline) and results_metrics to case_studies.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql("ALTER TABLE case_studies ADD duration VARCHAR(80) NOT NULL DEFAULT '' AFTER results");
        $this->addSql('ALTER TABLE case_studies ADD results_metrics JSON DEFAULT NULL AFTER duration');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE case_studies DROP results_metrics');
        $this->addSql('ALTER TABLE case_studies DROP duration');
    }
}
