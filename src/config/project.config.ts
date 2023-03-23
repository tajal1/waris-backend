import { deepFreeze } from '../private-modules/deepFreeze'

export const PROJ_CONFIG = deepFreeze({
    TEMPLATE: {
        TAG: {
            ALREADY_REGISTERED_PARTNER_TEMPLATE: 'already-registered',
            RESUME_UPLOAD_TEMPLATE: 'resume-upload-notification',
            REGISTRATION_PAGE_LINK_PARTNER_TEMPLATE: 'registration-page-link',
            OPERATION_BILL_UPDATE: 'operation-bill-update',
            PARTNER_INVOICE: 'partner-invoice'
        }
    },
    LINK: {
        REGISTRATION_PARTNER: 'https://waris.com/registration',
        EMAIL_VERIFICATION_PARTNER: `http://${process.env.APP_HOST}:${process.env.PORT}/api/temporary_partners/1`
    },
    MAIL: {
        DEFAULT_EMAIL_SUBJECT: 'WARIS mail',
        DEFAULT_EMAIL_BODY: 'Hi, Welcome to Waris.\nYour Registration link is Here'
    },
    FILE: {
        EXTENSIONS: ['jpg', 'png', 'jpeg', 'pdf', 'docs', 'doc'],
        RESUME_EXT: ['pdf', 'docs', 'doc'],
        MAX_FILE_UPLOAD_SIZE: 5 // mb
    },
    CLOUD: {
        DEFAULT_RULE_NAME: 'Waris-file-upload-rule'
    }
})
