import type { TypeormEngine } from "../../infrastructure/index.js";

interface GenerateMigrationUseCase {
  execute: (name: string) => void;
}

export class GenerateMigration implements GenerateMigrationUseCase {
  constructor(private readonly typeormEngine: TypeormEngine) {}
  public execute = (name: string) => {
    this.typeormEngine.generate(name);
  };
}
