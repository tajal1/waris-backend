export const TOKEN_CONSTANTS = Object.freeze({
    TOKEN_MESSAGES: {
        UNABLE_TO_DECODE_JWT: 'Unable to decode JWT'
    },
    ARTIFACT_TOKEN_LENGTH: 32,
    JWT_SALT: 'adsad',
    JWT_SALT_REQUIRED: 'Jwt salt required',
    SUBJECT: {
        LOGIN: 'login',
        RESET_PASSWORD: 'resetPassword',
        REFRESH_TOKEN: 'refreshToken',
        REGISTER_REQUEST: 'registerRequest',
        FORGOT_PASSWORD: 'forgotPassword',
        EMPLOYEE_REQUEST: 'employeeRequest'
    },
    AUTH_JWT: {
        NAME: 'jwt',
        JWT: 'JWT',
        JWT_TOKEN_EXPIRE: 86400, // seconds = 24 hours
        REDIS_DURATION: 86400 // seconds => 24 hours.
    },
    AUTH_REFRESH_TOKEN: {
        NAME: 'refreshToken',
        REGISTER_REQUEST_TOKEN_EXPIRE: '30d', // 30 days
        REDIS_DURATION: 2592000 // seconds => 30 days,
    },
    REGISTER_REQUEST_TOKEN: {
        NAME: 'service',
        SERVICE: 'SERVICE',
        REGISTER_REQUEST_TOKEN_EXPIRE: '2d',
        REDIS_DURATION: 172800 // Second,
    },
    FORGOT_PASSWORD: {
        NAME: 'forgotPassword',
        REDIS_DURATION: 172800 // Second => 48 hrs,
    },
    TYPES: {
        ARTIFACT: 'artifact',
        JWT: 'jwt'
    }
});
