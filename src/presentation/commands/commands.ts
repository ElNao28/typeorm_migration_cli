import {
  CreateMigration,
  GenerateMigration,
  RevertMigration,
  RunMigration,
} from "../../application/index.js";
import type { ValidCommands } from "../../config/index.js";

export class Commands {
  public static execute(command: ValidCommands, name: string) {
    switch (command) {
      case "generate":
        const generateMigration = new GenerateMigration();
        generateMigration.execute(name);
        break;
      case "create":
        const createMigration = new CreateMigration();
        createMigration.execute(name);
        break;
      case "run":
        const runMigration = new RunMigration();
        runMigration.execute();
        break;
      case "revert":
        const revertMigration = new RevertMigration();
        revertMigration.execute();
        break;
    }
  }
}
