import type { TypeormEngine } from "../../infrastructure/index.js";

interface RunMigrationUseCase {
  execute: () => void;
}

export class RunMigration implements RunMigrationUseCase {
  constructor(private readonly typeormEngine: TypeormEngine) {}
  public execute = () => {
    this.typeormEngine.run();
  };
}
