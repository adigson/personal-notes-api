const path = require('path');
const Joi = require('joi');
const dotenv = require('dotenv');

// Load .env from project root (safe on Render too, where env vars are already injected)
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),
  PORT: Joi.number().integer().port().default(5000),
  MONGODB_URI: Joi.string().trim().required().messages({
    'string.empty': 'MONGODB_URI is required and cannot be empty.',
    'any.required': 'MONGODB_URI is required.',
  }),
  // Add JWT_SECRET or other keys here if your project uses them:
  // JWT_SECRET: Joi.string().min(16).required(),
})
  .unknown(true);

const { error, value } = envSchema.validate(process.env, {
  abortEarly: false,
  convert: true,
});

if (error) {
  console.error('Environment configuration error(s):');
  for (const detail of error.details) {
    // Only log the validation message—never log actual secret/URI values
    console.error(`- ${detail.message}`);
  }
  process.exit(1);
}

const config = Object.freeze({
  nodeEnv: value.NODE_ENV,
  port: value.PORT,
  mongoUri: value.MONGODB_URI,
});

module.exports = config;