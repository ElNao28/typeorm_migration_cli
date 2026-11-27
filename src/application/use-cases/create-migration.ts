interface CreateMigrationUseCase {
  execute: (name: string) => void;
}

export class CreateMigration implements CreateMigrationUseCase {
  constructor() {}
  public execute = (name: string) => {
    console.log(`Migration created! ${name}`);
  };
}
