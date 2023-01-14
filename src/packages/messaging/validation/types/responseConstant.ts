export const RISK_STATUS = {
    MIN: 2,
    MAX: 32
};
export const validatorConstant = {
    MIXED: {
        msg: 'Please enter a valid selection',
        code: 'VAL-1021'
    },
    REQUIRED: {
        msg: 'Field is required',
        code: 'VAL-1001'
    },
    STRING: {
        msg: 'Please enter a string value',
        code: 'VAL-1002'
    },
    NUMBER: {
        msg: 'Please enter a number value',
        code: 'VAL-1003'
    },
    INTEGER: {
        msg: 'Please enter a integer number',
        code: 'VAL-1004'
    },
    POSITIVE: {
        msg: 'Please enter a positive number',
        code: 'VAL-1005'
    },
    DATE: {
        msg: 'Please enter a valid date',
        code: 'VAL-1006'
    },
    BOOLEAN: {
        msg: 'Please enter a boolean value',
        code: 'VAL-1008'
    },
    ARRAY: {
        msg: 'Please enter a array value',
        code: 'VAL-1009'
    },
    URL: {
        msg: 'Please enter a URL value',
        code: 'VAL-1010'
    },
    EMAIL: {
        msg: 'Please enter a valid email',
        code: 'VAL-1011'
    },
    PHONE_NUMBER: {
        msg: 'Please enter a valid phone number',
        code: 'VAL-1015'
    },
    COLOR: {
        msg: 'Please enter a valid color',
        code: 'VAL-1016'
    },
    INVALID_VALUE: {
        msg: 'Please enter a valid value',
        code: 'VAL-1017'
    },
    INVALID_DATE_TIME: {
        msg: 'Please enter a valid date time',
        code: 'VAL-1018'
    },
    EMPTY_VALUE: {
        msg: 'Please enter a valid value',
        code: 'VAL-1019'
    },
    POST_CODE: {
        msg: 'Please enter a valid post code',
        code: 'VAL-1020'
    },
    MIN_RISK_STATUS: {
        msg: `Risk status must be greater than or equal to ${RISK_STATUS.MIN} character`,
        code: 'VAL-1025'
    },
    MAX_RISK_STATUS: {
        msg: `Risk status must be greater than or equal to ${RISK_STATUS.MAX} character`,
        code: 'VAL-1025'
    }
};
