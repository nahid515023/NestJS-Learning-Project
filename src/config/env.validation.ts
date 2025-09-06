import Joi from 'joi';

export default Joi.object({
  APP_NAME: Joi.string().default('myapps'),
  API_VERSION: Joi.string().default('0.0.1'),
  PORT: Joi.number().port().default(3000),

  DATABASE_PORT: Joi.number().port().default(5432),
  DATABASE_HOST: Joi.string().required(),
  DATABASE_USERNAME: Joi.string().required(),
  DATABASE_PASSWORD: Joi.string().required(),
  DATABASE_NAME: Joi.string().required(),

  ACCESS_SECRET: Joi.string().required(),
  REFRESH_SECRET: Joi.string().required(),
  JWT_TOKEN_AUDIENCE: Joi.string().required(),
  JWT_TOKEN_ISSUER: Joi.string().required(),
  JWT_ACCESS_TOKEN_TTL: Joi.string().required(),
  JWT_REFRESH_TOKEN_TTL: Joi.string().required(),
  CLIENT_ID: Joi.string().required(),
  CLIENT_SECRET: Joi.string().required(),

  SMTP_HOST:Joi.string().required(),
  SMTP_PORT:Joi.number().required(),
  SMTP_USERNAME:Joi.string().required(),
  SMTP_PASSWORD:Joi.string().required(),
});
