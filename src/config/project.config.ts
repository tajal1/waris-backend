export const PROJ_CONFIG = Object.freeze({
    // Template tags
    TAG_ALREADY_REGISTERED_PARTNER_TEMPLATE: 'already-registered',
    TAG_REGISTRATION_PAGE_LINK_PARTNER_TEMPLATE: 'registration-page-link',
    TAG_PARTNER_INVOICE: 'partner-invoice',
    TAG_OPERATION_BILL_UPDATE: 'operation-bill-update',
    LINK_REGISTRATION_PARTNER: 'https://waris.com/registration',
    LINK_EMAIL_VERIFICATION_PARTNER: `http://${process.env.APP_HOST}:${process.env.PORT}/api/temporary_partners/1`,
    DEFAULT_EMAIL_SUBJECT: 'WARIS mail',
    DEFAULT_EMAIL_BODY: 'Hi, Welcome to Waris.\nYour Registration link is Here'
})
