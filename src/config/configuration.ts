export default () => ({
  appName: process.env.APP_NAME || 'PosterBD',
  apiVersion: process.env.API_VERSION,
  port: parseInt(process.env.PORT ?? '3000', 10),
  database: {
    host: process.env.DATABASE_HOST,
    port: parseInt(process.env.DATABASE_PORT ?? '5432', 10),
    username: process.env.DATABASE_USERNAME,
    password: process.env.DATABASE_PASSWORD,
    database: process.env.DATABASE_NAME,
  },
  jwtSecret: {
    access: process.env.ACCESS_SECRET,
    refresh: process.env.REFRESH_SECRET,
    audience: process.env.JWT_TOKEN_AUDIENCE,
    issuer: process.env.JWT_TOKEN_ISSUER,
    token_ttl: process.env.JWT_ACCESS_TOKEN_TTL,
    refresh_ttl: process.env.JWT_REFRESH_TOKEN_TTL,
  },
  google: {
    client_id: process.env.CLIENT_ID,
    client_secret: process.env.CLIENT_SECRET,
  },
  smtp:{
    host:process.env.SMTP_HOST,
    port:process.env.SMTP_PORT,
    username:process.env.SMTP_USERNAME,
    password:process.env.SMTP_PASSWORD,
  }
});
