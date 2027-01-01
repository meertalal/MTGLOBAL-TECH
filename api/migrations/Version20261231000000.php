<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261231000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Drop the unused home_services table; the home accordion now reads from services.show_on_home.';
    }

    public function up(Schema $schema): void
    {
        $schema->dropTable('home_services');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('CREATE TABLE home_services (
            id INT UNSIGNED NOT NULL AUTO_INCREMENT,
            title VARCHAR(120) NOT NULL,
            description VARCHAR(500) NOT NULL,
            image VARCHAR(255) NOT NULL DEFAULT "",
            image_alt VARCHAR(255) NOT NULL DEFAULT "",
            link_url VARCHAR(255) NOT NULL DEFAULT "/services",
            sort_order INT NOT NULL DEFAULT 0,
            is_active TINYINT(1) NOT NULL DEFAULT 1,
            created_at DATETIME NOT NULL,
            updated_at DATETIME NOT NULL,
            PRIMARY KEY (id),
            INDEX idx_home_services_sort (sort_order),
            INDEX idx_home_services_active (is_active)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci ENGINE = InnoDB');
    }
}
