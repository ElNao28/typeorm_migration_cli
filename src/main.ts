import { CliApp } from "./presentation/cli-app.js";

(async () => {
  await main();
})();

async function main() {
  await CliApp.run();
}
