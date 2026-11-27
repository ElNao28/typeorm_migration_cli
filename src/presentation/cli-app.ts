import { yarg } from "../config/index.js";
import { CommandsSchema } from "../domain/index.js";
import { Commands } from "./commands/commands.js";

export class CliApp {
  static async run() {
    const { _, name = "" } = yarg;
    const { success, data } = CommandsSchema.safeParse(_);

    if (!success) throw new Error("Command invalid");

    if (_.length > 0) {
      await Commands.execute(data[0]!, name as string);
    }
  }
}
