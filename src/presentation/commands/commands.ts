import {
  CreateMigration,
  GenerateConfigurationFile,
  GenerateMigration,
  RevertMigration,
  RunMigration,
} from "../../application/index.js";
import type { ValidCommands } from "../../config/index.js";
import {
  FileSystemRepositoryImpl,
  TypeormEngineFactory,
} from "../../infrastructure/index.js";

export class Commands {
  public static async execute(command: ValidCommands, name: string) {
    switch (command) {
      case "create": {
        const typeormEngine = await TypeormEngineFactory.create();
        const createMigration = new CreateMigration(typeormEngine);
        createMigration.execute(name);
        break;
      }
      case "generate": {
        const typeormEngine = await TypeormEngineFactory.create();
        const generateMigration = new GenerateMigration(typeormEngine);
        generateMigration.execute(name);
        break;
      }
      case "run": {
        const typeormEngine = await TypeormEngineFactory.create();
        const runMigration = new RunMigration(typeormEngine);
        runMigration.execute();
        break;
      }
      case "revert": {
        const typeormEngine = await TypeormEngineFactory.create();
        const revertMigration = new RevertMigration(typeormEngine);
        revertMigration.execute();
        break;
      }
      case "init": {
        const fileSystemRepository = new FileSystemRepositoryImpl();
        const generateConfigurationFile = new GenerateConfigurationFile(
          fileSystemRepository,
        );
        await generateConfigurationFile.execute();
        break;
      }
    }
  }
}
