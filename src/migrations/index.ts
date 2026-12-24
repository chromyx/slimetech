import * as migration_20261224_194830_initial from './20261224_194830_initial';

export const migrations = [
  {
    up: migration_20261224_194830_initial.up,
    down: migration_20261224_194830_initial.down,
    name: '20261224_194830_initial'
  },
];
