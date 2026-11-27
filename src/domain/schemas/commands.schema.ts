import { z } from "zod";
import { ValidCommands } from "../../config/index.js";

export const CommandsSchema = z.array(z.enum(ValidCommands));
