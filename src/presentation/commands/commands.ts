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
  private static async createTypeormEngine(): Promise<TypeormEngine> {
    const configurationRepository = new ConfigurationRepositoryImpl();
    const { datasource, migrationsPath } =
      await configurationRepository.findConfiguration();
    const packageManager = configurationRepository.findPackageManager();
    const commandExecutor = new CommandExecutor();

    return new TypeormEngine({
      dataSourcePath: datasource,
      migrationsPath,
      packageManager,
      execFunction: commandExecutor.executeTypeormMigration,
    });
  }

  public static async execute(command: ValidCommands, name: string) {
    switch (command) {
      case "create": {
        const typeormEngine = await this.createTypeormEngine();
        const createMigration = new CreateMigration(typeormEngine);
        createMigration.execute(name);
        break;
      }
      case "generate": {
        const typeormEngine = await this.createTypeormEngine();
        const generateMigration = new GenerateMigration(typeormEngine);
        generateMigration.execute(name);
        break;
      }
      case "run": {
        const typeormEngine = await this.createTypeormEngine();
        const runMigration = new RunMigration(typeormEngine);
        runMigration.execute();
        break;
      }
      case "revert": {
        const typeormEngine = await this.createTypeormEngine();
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
