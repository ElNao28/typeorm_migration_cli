import {
  CreateMigration,
  GenerateConfigurationFile,
  GenerateMigration,
  RevertMigration,
  RunMigration,
} from "../../application/index.js";
import type { ValidCommands } from "../../config/index.js";
import { FileSystemRepositoryImpl } from "../../infrastructure/index.js";

export class Commands {
  public static async execute(command: ValidCommands, name: string) {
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
      case "init":
        const fileSystemRepository = new FileSystemRepositoryImpl();
        const generateConfigurationFile = new GenerateConfigurationFile(
          fileSystemRepository,
        );
        await generateConfigurationFile.execute();
        break;
    }
  }
}
