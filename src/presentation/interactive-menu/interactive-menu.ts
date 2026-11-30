import {
  CreateMigration,
  GenerateMigration,
  RevertMigration,
  RunMigration,
} from "../../application/index.js";
import { TypeormEngineFactory } from "../../infrastructure/index.js";
import { menuChoices } from "./config/constants/menu-choices.constant.js";
import { InquirierConfig } from "./config/inquirier.config.js";

export class InteractiveMenu {
  public static async execute() {
    try {
      let isContinue: boolean = true;
      do {
        let choiceSelected = await InquirierConfig.selectMenu(
          "Select a migration operation:",
          menuChoices,
        );

        switch (choiceSelected) {
          case "run": {
            const isConfirm = await InquirierConfig.confirmAction(
              "Are you sure you want to run pending migrations?",
            );
            if (!isConfirm) {
              console.log("Operation cancelled");
              break;
            }
            const typeormEngine = await TypeormEngineFactory.create();
            const runMigration = new RunMigration(typeormEngine);
            runMigration.execute();
            break;
          }
          case "generate": {
            const answer = await InquirierConfig.inputName(
              "Enter a name for the migration:",
            );
            const typeormEngine = await TypeormEngineFactory.create();
            const generateMigration = new GenerateMigration(typeormEngine);
            generateMigration.execute(answer);
            break;
          }
          case "create": {
            const answer = await InquirierConfig.inputName(
              "Enter a name for the migration:",
            );
            const typeormEngine = await TypeormEngineFactory.create();
            const createMigration = new CreateMigration(typeormEngine);
            createMigration.execute(answer);
            break;
          }
          case "revert": {
            const isConfirm = await InquirierConfig.confirmAction(
              "Are you sure you want to revert the last executed migration?",
            );
            if (!isConfirm) {
              console.log("Operation cancelled");
              break;
            }
            const typeormEngine = await TypeormEngineFactory.create();
            const revertMigration = new RevertMigration(typeormEngine);
            revertMigration.execute();
            break;
          }
        }

        isContinue = await InquirierConfig.confirmAction(
          "Would you like to perform another operation?",
        );

        if (!isContinue) console.log("Migration tool closed. Goodbye!");
      } while (isContinue);
    } catch (error) {
      if (error instanceof Error && error.name === "ExitPromptError") {
        console.log("Operation cancelled");
        return;
      }
      throw error;
    }
  }
}
