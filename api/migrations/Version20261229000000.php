<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261229000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Add optional delivery year to case_studies.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE case_studies ADD year VARCHAR(4) NULL DEFAULT NULL AFTER duration');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE case_studies DROP year');
    }
}
