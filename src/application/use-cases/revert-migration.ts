import type { TypeormEngine } from "../../infrastructure/index.js";

interface RevertMigrationUseCase {
  execute: () => void;
}

export class RevertMigration implements RevertMigrationUseCase {
  constructor(private readonly typeormEngine: TypeormEngine) {}
  public execute = () => {
    this.typeormEngine.revert();
  };
}
