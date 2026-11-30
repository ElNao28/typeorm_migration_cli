import { CommandExecutor } from "../executor/command-executor.js";
import { ConfigurationRepositoryImpl } from "../repositories/configuration.repository.js";
import { TypeormEngine } from "../typeorm/typeorm-engine.js";

export class TypeormEngineFactory {
  public static async create(): Promise<TypeormEngine> {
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
}
