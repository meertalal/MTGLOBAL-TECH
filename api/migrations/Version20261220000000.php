<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261220000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create home_services table and seed the home accordion service cards.';
    }

    public function up(Schema $schema): void
    {
        $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');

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

        // Seed home_services from the existing services catalog so published
        // state, descriptions, images and ordering carry over. link_url is
        // derived from each service slug.
        $this->addSql(
            'INSERT INTO home_services (title, description, image, image_alt, link_url, sort_order, is_active, created_at, updated_at)
             SELECT title, LEFT(description, 500), image, image_alt,
                    CONCAT("/services/", slug), sort_order, is_published, ?, ?
             FROM services',
            [$now, $now],
        );
    }

    public function down(Schema $schema): void
    {
        $this->throwIrreversibleMigrationException(
            'Home services may have been edited by administrators; rolling this migration back would risk data loss.',
        );
    }

}
