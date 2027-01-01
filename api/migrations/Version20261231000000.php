<?php

declare(strict_types=1);

namespace App\Migrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261231000000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Move home_services content into services home fields, then drop home_services.';
    }

    public function up(Schema $schema): void
    {
        if (!$schema->hasTable('home_services')) {
            return;
        }

        $rows = $this->connection->fetchAllAssociative(
            'SELECT title, description, image, image_alt, sort_order, is_active FROM home_services ORDER BY sort_order ASC, id ASC'
        );

        foreach ($rows as $row) {
            $title = trim((string) ($row['title'] ?? ''));
            if ($title === '') {
                continue;
            }

            $description = trim((string) ($row['description'] ?? ''));
            $image = trim((string) ($row['image'] ?? ''));
            $imageAlt = trim((string) ($row['image_alt'] ?? ''));
            $sortOrder = (int) ($row['sort_order'] ?? 0);
            $isActive = (int) ($row['is_active'] ?? 0) === 1 ? 1 : 0;

            $serviceId = $this->connection->fetchOne(
                'SELECT id FROM services WHERE LOWER(title) = LOWER(:title) ORDER BY id ASC LIMIT 1',
                ['title' => $title],
            );

            if ($serviceId !== false) {
                $this->addSql(
                    'UPDATE services
                     SET show_on_home = :showOnHome,
                         home_order = :homeOrder,
                         home_short_text = CASE WHEN :description <> \'\' THEN :description ELSE home_short_text END,
                         image_alt = CASE WHEN (image IS NULL OR image = \'\') AND :image <> \'\' AND :imageAlt <> \'\' THEN :imageAlt ELSE image_alt END,
                         image = CASE WHEN (image IS NULL OR image = \'\') AND :image <> \'\' THEN :image ELSE image END,
                         updated_at = CURRENT_TIMESTAMP
                     WHERE id = :id',
                    [
                        'showOnHome' => $isActive,
                        'homeOrder' => $sortOrder,
                        'description' => $description,
                        'image' => $image,
                        'imageAlt' => $imageAlt,
                        'id' => (int) $serviceId,
                    ],
                );
                continue;
            }

            $slug = $this->uniqueSlug($title);
            $now = (new \DateTimeImmutable())->format('Y-m-d H:i:s');
            $this->addSql(
                'INSERT INTO services (slug, title, description, icon, image, image_alt, sort_order, is_published, show_on_home, home_short_text, home_order, created_at, updated_at)
                 VALUES (:slug, :title, :description, :icon, :image, :imageAlt, :sortOrder, :published, :showOnHome, :homeShortText, :homeOrder, :createdAt, :updatedAt)',
                [
                    'slug' => $slug,
                    'title' => $title,
                    'description' => $description !== '' ? $description : $title,
                    'icon' => 'code2',
                    'image' => $image,
                    'imageAlt' => $imageAlt,
                    'sortOrder' => $sortOrder,
                    'published' => $isActive,
                    'showOnHome' => $isActive,
                    'homeShortText' => $description !== '' ? $description : null,
                    'homeOrder' => $sortOrder,
                    'createdAt' => $now,
                    'updatedAt' => $now,
                ],
            );
        }

        $this->addSql('DROP TABLE home_services');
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

    /** @var array<string, true> */
    private array $reservedSlugs = [];

    private function uniqueSlug(string $title): string
    {
        $base = strtolower(trim((string) preg_replace('/[^a-z0-9]+/', '-', strtolower($title)), '-'));
        if ($base === '') {
            $base = 'home-service';
        }
        $base = substr($base, 0, 100);

        $slug = $base;
        $suffix = 2;
        while (
            isset($this->reservedSlugs[$slug])
            || $this->connection->fetchOne('SELECT id FROM services WHERE slug = :slug', ['slug' => $slug]) !== false
        ) {
            $tail = '-' . $suffix;
            $slug = substr($base, 0, 120 - strlen($tail)) . $tail;
            $suffix++;
        }

        $this->reservedSlugs[$slug] = true;

        return $slug;
    }
}
