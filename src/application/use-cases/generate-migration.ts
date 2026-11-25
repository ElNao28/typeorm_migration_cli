interface GenerateMigrationUseCase {
  execute: () => void;
}

export class GenerateMigration implements GenerateMigrationUseCase {
  constructor() {}
  public execute = () => {
    console.log("Migration generated!");
  };
}
