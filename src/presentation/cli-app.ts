import { CommandsSchema } from "../domain/index.js";
import { Commands } from "./commands/commands.js";
import { yarg } from "./commands/config/command-yargs.config.js";
import { InteractiveMenu } from "./interactive-menu/interactive-menu.js";

export class CliApp {
  static async run() {
    const { _, name = "" } = yarg;
    const { success, data } = CommandsSchema.safeParse(_);

    if (!success) throw new Error("Command invalid");

    if (_.length === 0) {
      InteractiveMenu.execute();
      return;
    }
    await Commands.execute(data[0]!, name as string);
  }
}
