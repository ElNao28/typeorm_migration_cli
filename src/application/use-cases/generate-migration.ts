interface GenerateMigrationUseCase {
  execute: (name: string) => void;
}

export class GenerateMigration implements GenerateMigrationUseCase {
  constructor() {}
  public execute = (name: string) => {
    console.log(`Migration generated! ${name}`);
  };
}
