import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: process.env.PORT ?? '8080',
  databaseUrl: process.env.DATABASE_URL,
  jwtSecret: process.env.JWT_SECRET,
  denrApiKey: process.env.DENR_API_KEY,
  denrBaseUrl: process.env.DENR_API_BASE_URL,
};

// Optional: validate and fail-fast (use zod or another validator in production)
if (!config.databaseUrl) {
  console.warn('WARNING: DATABASE_URL is not set. Set it in your environment.');
}
