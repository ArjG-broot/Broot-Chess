import dotenv from "dotenv";
import path from "path";

export function loadEnvironment() {
  const isDevScript = process.env.npm_lifecycle_event === "dev";
  if (isDevScript) {
    process.env.NODE_ENV = "development";
  }

  const fileName = isDevScript ? ".env.development.local" : ".env";
  const result = dotenv.config({
    path: path.resolve(process.cwd(), fileName),
    override: isDevScript,
  });

  if (
    result.error &&
    (result.error as NodeJS.ErrnoException).code !== "ENOENT"
  ) {
    throw result.error;
  }
}
