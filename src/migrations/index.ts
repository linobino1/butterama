import * as migration_20241206_145213_migration from './20241206_145213_migration';

export const migrations = [
  {
    up: migration_20241206_145213_migration.up,
    down: migration_20241206_145213_migration.down,
    name: '20241206_145213_migration'
  },
];
