import { execFileSync } from "node:child_process";
import type { PackageManager } from "../../config/index.js";

export class CommandExecutor {
  public executeTypeormMigration(
    packageManager: PackageManager,
    args: string[],
  ) {
    execFileSync(packageManager, ["exec", ...args], {
      stdio: "inherit",
    });
  }
}
