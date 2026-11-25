interface RunMigrationUseCase {
  execute: () => void;
}

export class RunMigration implements RunMigrationUseCase {
  constructor() {}
  public execute = () => {
    console.log("Migrations running!");
  };
}
