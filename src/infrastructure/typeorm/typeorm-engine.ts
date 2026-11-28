import { join } from "node:path";
import type { PackageManager } from "../../config/index.js";

interface TypeormEngineProps {
  packageManager: PackageManager;
  dataSourcePath: string;
  migrationsPath: string;
  execFunction: (packageManager: PackageManager, args: string[]) => void;
}

export class TypeormEngine {
  constructor(private props: TypeormEngineProps) {}

  public create(name: string): void {
    const { execFunction, migrationsPath, packageManager } = this.props;
    const fullPath = join(migrationsPath, name);
    execFunction(packageManager, [
      "typeorm-ts-node-esm",
      "migration:create",
      fullPath,
    ]);
  }

  public generate(name: string): void {
    const { execFunction, migrationsPath, packageManager, dataSourcePath } =
      this.props;
    const fullPath = join(migrationsPath, name);
    execFunction(packageManager, [
      "typeorm-ts-node-esm",
      "migration:generate",
      "-d",
      dataSourcePath,
      fullPath,
    ]);
  }

  public run(): void {
    const { execFunction, packageManager, dataSourcePath } = this.props;
    execFunction(packageManager, [
      "typeorm-ts-node-esm",
      "migration:run",
      "-d",
      dataSourcePath,
    ]);
  }

  public revert(): void {
    const { execFunction, packageManager, dataSourcePath } = this.props;
    execFunction(packageManager, [
      "typeorm-ts-node-esm",
      "migration:revert",
      "-d",
      dataSourcePath,
    ]);
  }
}
