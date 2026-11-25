interface CreateMigrationUseCase {
  execute: () => void;
}

export class CreateMigration implements CreateMigrationUseCase {
  constructor() {}
  public execute = () => {
    console.log("Migration created!");
  };
}
