import { MailDataRequired } from '@sendgrid/helpers/classes/mail';
import sgMail from '@sendgrid/mail';
import { CodedError, CustomError } from '../error/customError.service';
import { emailResponseConstant } from './email.response.constant';
import { emailConstant } from './email.constant';

export class EmailService {
    constructor() {
        const key = process.env.SENDGRID_API_KEY ?? undefined;

        if (key === undefined) {
            const errors: [CodedError] = [
                {
                    msg: emailResponseConstant.EMAIL_MISSING_KEY.MASSAGE,
                    code: emailResponseConstant.EMAIL_MISSING_KEY.CODE
                }
            ];

            throw new CustomError(errors);
        }

        sgMail.setApiKey(key);
    }

    async sendMail(emailData: MailDataRequired) {
        try {
            await sgMail.send(emailData);
            return true;
        } catch (error: any) {
            throw new Error(error);
        }
    }
}

export const sendEmail = async (
    message: string,
    to: string,
    from?: string,
    subject?: string
): Promise<string | boolean | undefined> => {
    const emailPayload = {
        to,
        from: from ? from : (process.env.MAIL_SENDER_EMAIL as string),
        subject: subject ? subject : emailConstant.EMAIL_MESSAGE.REGISTER_REQUEST.SUBJECT.JP,
        text: message
    };

    return !!(await new EmailService().sendMail(emailPayload));
};
