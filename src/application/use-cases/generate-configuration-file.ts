interface GenerateConfigurationFileUseCase {
  execute: () => Promise<void>;
}

export class GenerateConfigurationFile implements GenerateConfigurationFileUseCase {
  public async execute(): Promise<void> {
    console.log("Configuration file created!");
  }
}
