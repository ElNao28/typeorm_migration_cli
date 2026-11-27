interface LockFile {
  file: string;
  manager: "npm" | "pnpm" | "yarn";
}
export const LOCK_FILES: LockFile[] = [
  { file: "pnpm-lock.yaml", manager: "pnpm" },
  { file: "yarn.lock", manager: "yarn" },
  { file: "package-lock.json", manager: "npm" },
];
