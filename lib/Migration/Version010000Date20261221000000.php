<?php
declare(strict_types=1);

namespace OCA\TravelMap\Migration;

use Closure;
use OCP\DB\ISchemaWrapper;
use OCP\DB\Types;
use OCP\Migration\IOutput;
use OCP\Migration\SimpleMigrationStep;

class Version010000Date20261221000000 extends SimpleMigrationStep {
    public function changeSchema(IOutput $output, Closure $schemaClosure, array $options): ?ISchemaWrapper {
        /** @var ISchemaWrapper $schema */
        $schema = $schemaClosure();

        if (!$schema->hasTable('travelmap_countries')) {
            $table = $schema->createTable('travelmap_countries');

            $table->addColumn('id', Types::BIGINT, [
                'autoincrement' => true,
                'notnull' => true,
                'unsigned' => true,
            ]);
            $table->addColumn('user_id', Types::STRING, [
                'notnull' => true,
                'length' => 64,
            ]);
            $table->addColumn('country_code', Types::STRING, [
                'notnull' => true,
                'length' => 2,
            ]);
            $table->addColumn('status', Types::STRING, [
                'notnull' => true,
                'length' => 16,
                'default' => 'visited',
            ]);
            $table->addColumn('visit_count', Types::INTEGER, [
                'notnull' => true,
                'default' => 1,
                'unsigned' => true,
            ]);
            $table->addColumn('first_visited', Types::STRING, [
                'notnull' => false,
                'length' => 10,
            ]);
            $table->addColumn('last_visited', Types::STRING, [
                'notnull' => false,
                'length' => 10,
            ]);
            $table->addColumn('notes', Types::TEXT, [
                'notnull' => false,
            ]);
            $table->addColumn('updated_at', Types::BIGINT, [
                'notnull' => true,
                'default' => 0,
            ]);

            $table->setPrimaryKey(['id']);
            $table->addUniqueIndex(['user_id', 'country_code'], 'travelmap_user_country_uniq');
            $table->addIndex(['user_id'], 'travelmap_user_idx');
        }

        return $schema;
    }
}
