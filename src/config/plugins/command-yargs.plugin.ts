import yargs from "yargs";
import { hideBin } from "yargs/helpers";

export const yarg = yargs(hideBin(process.argv))
  .command("generate <name>", "Generate a new migration from entities")
  .command("create <name>", "Create a empty migration")
  .command("run", "Run all pending migrations")
  .command("revert", "Revert the last migration executed")
  .command("init", "Create configuration file typeorm-migration.config.json")
  .help()
  .parseSync();
