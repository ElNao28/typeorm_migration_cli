import type { TypeormEngine } from "../../infrastructure/index.js";

interface CreateMigrationUseCase {
  execute: (name: string) => void;
}

export class CreateMigration implements CreateMigrationUseCase {
  constructor(private readonly typeormEngine: TypeormEngine) {}
  public execute = (name: string) => {
    this.typeormEngine.create(name);
  };
}
