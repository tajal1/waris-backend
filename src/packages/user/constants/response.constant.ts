export const responseConstant = {
    AUTH: {
        LOGIN: {
            SUCCESS: {
                MESSAGE: 'Login Succeeded',
                CODE: '1101'
            },
            ERROR: {
                MESSAGE: 'Login failed',
                CODE: '1102'
            },
            INVALID_CREDENTIALS: {
                MESSAGE: 'Invalid credentials.',
                CODE: '0003'
            },
            INVALID_PASSWORD: {
                MESSAGE: 'Invalid password',
                CODE: '1103'
            }
        },
        ME: {
            SUCCESS: {
                MESSAGE: 'Profile fetch succeeded.',
                CODE: '1201'
            },
            ERROR: {
                MESSAGE: 'Profile fetch Failed.',
                CODE: '1202'
            }
        },
        TOKEN: {
            VALID_TOKEN: {
                MESSAGE: 'Valid token.',
                CODE: '3001'
            },
            INVALID_TOKEN: {
                MESSAGE: 'Invalid token.',
                CODE: '0009'
            },
            SUCCESS: {
                MESSAGE: 'Auth token refresh succeeded.',
                CODE: '1015'
            },
            ERROR: {
                MESSAGE: 'Access denied!',
                CODE: '0000'
            }
        }
    }
};
