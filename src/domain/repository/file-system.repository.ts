export abstract class FileSystemRepository {
  abstract readFile(path: string): Promise<Buffer>;
  abstract writeFile(path: string, data: string | Buffer): Promise<void>;
  abstract findFile(path: string): boolean;
}
