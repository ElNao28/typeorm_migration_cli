import { confirm, input, select } from "@inquirer/prompts";

interface Choice {
  name: string;
  value: string;
  description: string;
}

export class InquirierConfig {
  public static async selectMenu(
    message: string,
    choices: Choice[],
  ): Promise<string> {
    return select({
      message,
      choices: choices,
    });
  }

  public static async inputName(message: string): Promise<string> {
    const text = await input({
      message,
      validate: (value) => {
        if (!value.trim()) {
          return "Migration name cannot be empty.";
        }
        return (
          this.sanitizeName(value).length > 0 ||
          "Migration name must contain at least one letter or number."
        );
      },
    });
    return this.sanitizeName(text);
  }

  public static async confirmAction(message: string): Promise<boolean> {
    return confirm({
      message,
      default: true,
    });
  }

  private static sanitizeName(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9-]/g, "")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  }
}
