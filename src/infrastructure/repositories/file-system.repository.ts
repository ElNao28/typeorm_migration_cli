import { readFile, writeFile } from "fs/promises";
import { FileSystemRepository } from "../../domain/index.js";
import { existsSync } from "fs";

export class FileSystemRepositoryImpl extends FileSystemRepository {
  public readFile(path: string): Promise<Buffer> {
    return readFile(path);
  }

  public async writeFile(path: string, data: Buffer): Promise<void> {
    await writeFile(path, data);
  }

  public findFile(path: string): boolean {
    return existsSync(path);
  }
}
