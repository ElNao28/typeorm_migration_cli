import { readFile, writeFile } from "fs/promises";
import { FileSystemRepository } from "../../domain/index.js";
import { existsSync } from "fs";

export class FileSystemRepositoryImpl extends FileSystemRepository {
  public readFile(path: string): Promise<string> {
    return readFile(path, "utf8");
  }

  public async writeFile(path: string, data: string | Buffer): Promise<void> {
    await writeFile(path, data, { flag: "wx" });
  }

  public findFile(path: string): boolean {
    return existsSync(path);
  }
}
