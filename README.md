# TypeORM Migrations CLI

A simple CLI tool to manage TypeORM migrations.

## Features

- Create empty migrations.
- Generate migrations automatically from entity changes.
- Run pending migrations.
- Revert the last executed migration.
- Interactive menu powered by Inquirer.
- Direct command execution.

## Installation

```bash
pnpm install
```

## Usage

Start the CLI without arguments to open the interactive menu:

```bash
pnpm run migration
```

You can also execute operations directly using commands:

### Create a migration

Creates an empty migration file.

```bash
pnpm run migration create MigrationName
```

### Generate a migration

Generates a migration based on changes detected in your entities.

```bash
pnpm run migration generate MigrationName
```

### Run migrations

Executes all pending migrations.

```bash
pnpm run migration run
```

### Revert migration

Reverts the last executed migration.

```bash
pnpm run migration revert
```

### Initialize configuration

Creates the configuration file.

```bash
pnpm run migration init
```

## Configuration

Before using the migration commands, initialize the configuration:

```bash
pnpm run migration init
```

This generates a `typeorm-migration.config.json` file.

Example:

```json
{
  "datasource": "database/postgres.datasource.ts",
  "migrationsPath": "database/migrations"
}
```

- `datasource`: Path to your TypeORM DataSource.
- `migrationsPath`: Directory where migration files will be stored.

## Development

To build and start the application:

```bash
pnpm run dev
```

To build only:

```bash
pnpm run build
```

## Notes

This project is currently under development. Features and configuration may change.
