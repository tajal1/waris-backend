export const APP_CONFIG = Object.freeze({
    PORT: process.env.PORT ?? 8000,
    NODE_ENV: process.env.NODE_ENV ?? 'development',
    APP_HOST: process.env.APP_HOST ?? 'localhost'
});
