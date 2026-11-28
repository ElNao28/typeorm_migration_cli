import {
  CreateMigration,
  GenerateConfigurationFile,
  GenerateMigration,
  RevertMigration,
  RunMigration,
} from "../../application/index.js";
import type { ValidCommands } from "../../config/index.js";
import {
  CommandExecutor,
  ConfigurationRepositoryImpl,
  FileSystemRepositoryImpl,
  TypeormEngine,
} from "../../infrastructure/index.js";

export class Commands {
  public static async execute(command: ValidCommands, name: string) {
    switch (command) {
      case "create": {
        const configurationRepository = new ConfigurationRepositoryImpl();
        const commandExecutor = new CommandExecutor();
        const { migrationsPath, datasource: dataSourcePath } =
          await configurationRepository.findConfiguration();
        const packageManager = configurationRepository.findPackageManager();

        const typeormEngine = new TypeormEngine({
          packageManager,
          dataSourcePath,
          migrationsPath,
          execFunction: commandExecutor.executeTypeormMigration,
        });
        const createMigration = new CreateMigration(typeormEngine);
        createMigration.execute(name);
        break;
      }
      case "generate": {
        const generateMigration = new GenerateMigration();
        generateMigration.execute(name);
        break;
      }
      case "run": {
        const runMigration = new RunMigration();
        runMigration.execute();
        break;
      }
      case "revert": {
        const revertMigration = new RevertMigration();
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
