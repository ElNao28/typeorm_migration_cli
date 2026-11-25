interface RevertMigrationUseCase {
  execute: () => void;
}

export class RevertMigration implements RevertMigrationUseCase {
  constructor() {}
  public execute = () => {
    console.log("Migration reverted!");
  };
}
