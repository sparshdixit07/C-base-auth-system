import "dotenv/config";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value || value.startsWith("YOUR_")) {
    console.error(
      `\n[config] Missing environment variable ${name}.\n` +
        `Copy .env.example to .env and set a real value.\n`,
    );
    process.exit(1);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  databaseUrl: required("DATABASE_URL"),
  frontendOrigin: process.env.FRONTEND_ORIGIN?.trim() || "http://localhost:3000",
  isProduction: process.env.NODE_ENV === "production",
};
