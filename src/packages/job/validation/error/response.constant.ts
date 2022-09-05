import { Roles } from '../types/types';

/* eslint-disable no-template-curly-in-string */
export const responseConstant = {
    COMMON: {
        API_NOTFOUND: {
            MESSAGE: 'API not found',
            CODE: '1025'
        },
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
        EMAIL: {
            MISSING_KEY: {
                CODE: '0004',
                MASSAGE: 'Missing SendGrid API key'
            }
        },
        REQUEST_UNDEFINED: {
            CODE: '0005',
            MASSAGE: 'Request is undefined.'
        },
        CLIENTS: {
            NOT_FOUND_EMPLOYEE: {
                CODE: '1009',
                MESSAGE: 'Employee reference not found.'
            },
            NOT_FOUND_USER: {
                CODE: '1030',
                MESSAGE: 'User reference not found.'
            },
            FAILED: {
                MESSAGE: 'Error message',
                CODE: '1031'
            }
        },
        VALIDATION: {
            FAILED: {
                MESSAGE: 'Validation failed',
                CODE: '1032'
            }
        },
        UNKNOWN_ERROR: {
            MESSAGE: 'Unknown errors',
            CODE: '1363'
        }
    },
    AUTH: {
        REGISTER_REQUEST: {
            SUCCESS: {
                CODE: '1000',
                MESSAGE: 'Registration request succeeded.'
            },
            ERROR: {
                MESSAGE: 'Registration request failed!',
                CODE: '1001'
            },
            ALREADY_REGISTERED: {
                CODE: '1002',
                MESSAGE: 'Already have an account'
            },
            EMAIL_AND_URL_IS_REQUIRED: {
                CODE: '1003',
                MESSAGE: 'Email and Service Registration Url are required'
            },
            INVALID_EMAIL: {
                CODE: '1004',
                MESSAGE: 'Invalid email address'
            },
            CANNOT_SEND_EMAIL: {
                CODE: '0001',
                MESSAGE: 'Unable to send email.'
            }
        },
        VERIFICATION: {
            USER_STRATEGY: {
                INVALID_ROLE: {
                    CODE: '1006',
                    MESSAGE: 'Invalid role for this entry'
                }
            },
            EMPLOYEE_STRATEGY: {
                METHOD: {
                    CODE: '1007',
                    MESSAGE: 'Method not implemented.'
                }
            },
            ALREADY_VERIFIED_EMPLOYEE: {
                CODE: '1008',
                MESSAGE: 'This employee is already verified'
            },
            NOT_FOUND_EMPLOYEE: {
                CODE: '1009',
                MESSAGE: 'Employee reference not found.'
            },
            ALREADY_VERIFIED_USER: {
                CODE: '1010',
                MESSAGE: 'This user is already verified'
            },
            NOT_FOUND_USER: {
                CODE: '1030',
                MESSAGE: 'User reference not found.'
            },
            CANNOT_SEND_SMS: {
                CODE: '1501',
                MESSAGE: 'Unable to send sms.'
            },
            EMAIL_OR_MOBILE_NO_IS_REQUIRED: {
                CODE: '1502',
                MESSAGE: 'Email or mobile number is required.'
            }
        },
        RESEND_EMAIL: {
            ERROR: {
                MESSAGE: 'Unable to send email.',
                CODE: '1010'
            },
            SUCCESS: {
                MESSAGE: 'Email successfully sent.',
                CODE: '1011'
            },
            CANNOT_SEND_EMAIL: {
                CODE: '1012',
                MESSAGE: 'Unable to send email.'
            }
        },
        RESEND_SMS: {
            SUCCESS: {
                MESSAGE: 'SMS successfully sent.',
                CODE: '1020'
            },
            ERROR: {
                MESSAGE: 'Unable to send SMS.',
                CODE: '1021'
            }
        },
        SET_PASS: {
            ERROR: {
                MESSAGE: 'Request denied.',
                CODE: '1013'
            },
            INVALID_PASSWORD: {
                MESSAGE: 'Invalid password',
                CODE: '1014'
            }
        },
        TOKEN: {
            SUCCESS: {
                MESSAGE: 'Auth token refresh succeeded.',
                CODE: '1015'
            },
            ERROR: {
                MESSAGE: 'Auth token refresh failed.',
                CODE: '1016'
            }
        }
    },
    AUTHORIZATION: {
        ERROR: {
            MESSAGE: 'Unauthorized access!',
            CODE: '1021'
        },
        UNAUTHORIZED: {
            MESSAGE: 'You are not authorized to access this resource',
            CODE: '1023'
        }
    }
};
