export const menuChoices = [
  {
    name: "Run pending migrations",
    value: "run",
    description: "Apply migrations that have not yet been executed",
  },
  {
    name: "Generate a new migration",
    value: "generate",
    description:
      "Compare entities with the database schema and generate the required migration",
  },
  {
    name: "Create an empty migration",
    value: "create",
    description: "Create a migration file to write SQL changes manually",
  },
  {
    name: "Revert the last migration",
    value: "revert",
    description: "Undo the most recently executed migration",
  },
];
