export const emailResponseConstant = {
    SEND_EMAIL: {
        FAILED: {
            MESSAGE: 'Unable to send email.',
            CODE: '0001'
        },
        SUCCESS: {
            MESSAGE: 'Email successfully sent.',
            CODE: '0002'
        }
    },
    EMAIL_MISSING_KEY: {
        MASSAGE: 'Missing SendGrid API key',
        CODE: '0003'
    },
    EMAIL_AND_URL_IS_REQUIRED: {
        MESSAGE: 'Email and Service Registration Url are required',
        CODE: '0004'
    },
    INVALID_EMAIL: {
        MESSAGE: 'Invalid email address',
        CODE: '0005'
    }
};
