# TypeORM Migrations CLI

A simple CLI tool to manage TypeORM migrations.

## Features

- Create empty migrations.
- Generate migrations automatically from entity changes.
- Run pending migrations.
- Revert the last executed migration.
- Interactive menu powered by Inquirer.
- Direct command execution.

## Requirements

- Node.js 22 or higher.
- TypeORM installed in your project.
- TypeScript 6.x.
- ts-node 10.9.2 or higher.

> **Important:** TypeScript 7 is currently not supported with `ts-node@10.9.2`. Use TypeScript 6 to avoid compatibility issues.

## Installation

Install the required dependencies in your project:

```bash
pnpm add -D typescript@^6.0.2 ts-node
```

Then install the CLI as a development dependency:

```bash
pnpm add -D typeorm-migration-cli
```

## Usage

Run the CLI without arguments to open the interactive menu:

```bash
pnpm exec typeorm-migration
```

You can also execute operations directly using commands.

### Create a migration

Creates an empty migration file.

```bash
pnpm exec typeorm-migration create MigrationName
```

### Generate a migration

Generates a migration based on changes detected in your entities.

```bash
pnpm exec typeorm-migration generate MigrationName
```

### Run migrations

Executes all pending migrations.

```bash
pnpm exec typeorm-migration run
```

### Revert migration

Reverts the last executed migration.

```bash
pnpm exec typeorm-migration revert
```

### Initialize configuration

Creates the configuration file.

```bash
pnpm exec typeorm-migration init
```

## Configuration

Before using the migration commands, initialize the configuration:

```bash
pnpm exec typeorm-migration init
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
