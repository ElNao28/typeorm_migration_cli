import { join } from "node:path";
import type { PackageManager } from "../../config/index.js";
import { cwd } from "node:process";

interface TypeormEngineProps {
  packageManager: PackageManager;
  dataSourcePath: string;
  migrationsPath: string;
  execFunction: (packageManager: PackageManager, args: string[]) => void;
}

export class TypeormEngine {
  constructor(private props: TypeormEngineProps) {}

  public create(name: string) {
    const { execFunction, migrationsPath, packageManager } = this.props;
    const fullPath = join(cwd(), migrationsPath, name);

    execFunction(packageManager, [
      "typeorm-ts-node-esm",
      "migration:create",
      fullPath,
    ]);
  }
}
