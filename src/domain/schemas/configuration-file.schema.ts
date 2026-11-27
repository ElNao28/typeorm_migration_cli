import z from "zod";

export const ConfigurationFileSchema = z.object({
  datasource: z.string(),
  migrationsPath: z.string(),
});
