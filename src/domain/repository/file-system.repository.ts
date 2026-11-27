export abstract class FileSystemRepository {
  abstract readFile(path: string): Promise<Buffer>;
  abstract writeFile(path: string, data: Buffer): Promise<void>;
  abstract findFile(path: string): boolean;
}
