export const PROJ_CONFIG = Object.freeze({
    // Template tags
    TAG_ALREADY_REGISTERED_PARTNER_TEMPLATE: 'already-registered',
    TAG_RESUME_UPLOAD_TEMPLATE: 'resume-upload-notification',
    TAG_REGISTRATION_PAGE_LINK_PARTNER_TEMPLATE: 'registration-page-link',
    LINK_REGISTRATION_PARTNER: 'https://waris.com/registration',
    LINK_EMAIL_VERIFICATION_PARTNER: `http://${process.env.APP_HOST}:${process.env.PORT}/api/temporary_partners/1`,
    DEFAULT_EMAIL_SUBJECT: 'WARIS mail',
    DEFAULT_EMAIL_BODY: 'Hi, Welcome to Waris.\nYour Registration link is Here',
    DEFAULT_ENTRY_MAIL: 'entry@waris.co.jp',
    DEFAULT_EMAIL_RECEIPIENT: 'Waris',
    LCS_DEFAULT_RULE_NAME: 'Waris-file-upload-rule',
    LCS_BUCKET_FOLDER_NAME: 'files',
    MAX_FILE_UPLOAD_SIZE: 5,
    FILE_EXTENSIONS: ['jpg', 'png', 'jpeg', 'pdf', 'docs']
})
