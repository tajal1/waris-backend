import { PROJ_CONFIG } from './../../config/project.config';
import { sendAnnotatedEmail } from './../functionals/sendEmail';
import { TTemporaryPartner } from './../stubs/temporarypartner.type';
import { IRC, IResComm } from 'lib-irc';
import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import { emailValidation } from '../../private-modules/emailValidation';
import { TPartner } from '../stubs/partner.type';
import { TMessageTemplate } from '../stubs/messagetemplate.type';
import { TTemplateAnnotation } from '../stubs/templateannotation.type';
import { sendEmail } from '../../private-modules/email/email.service';

const getMessageTemplate = async (tag: string, placeholder: { [key: string]: any }) => {
    const rMessageTemplate: IResComm | undefined = IRC.instance.getResource('MessageTemplates');
    const rTemplateAnnotation: IResComm | undefined = IRC.instance.getResource('TemplateAnnotations');

    // get MessageTemplate using tag.
    const messageTemplates: { count: number; rows: TMessageTemplate[] } = await rMessageTemplate?.get(
        //TODO: missing agency ID
        { where: { tag } },
        true
    );
    const messageTemplate = messageTemplates?.rows[0];
    let msgBody: string = messageTemplate?.msgBody;
    const templateAnnotation: { count: number; rows: TTemplateAnnotation[] } = await rTemplateAnnotation?.get({}, true);

    // replace MessageTemplate.msgBody using TemplateAnnotation with placeholder.

    return msgBody;
};

const logic: Logic<any> = async (req: any, Model: any) => {
    const data: TTemporaryPartner | undefined = { ...req.body, ...req.params };

    try {
        // if email, isAgreedTerms, isAgreedPDSTerms is absent from the request,
        //   validator rejects the request.

        // For `isAgreedTerms` & `isAgreedPDSTerms`, if they are undefined or false, reject registration request.
        if (!data?.isAgreedTerms || !data?.isAgreedPDSTerms)
            throw new Error('All registration terms should be agreed.');

        // `isEmailVerified` should be ignored from the request.
        if (data.isEmailVerified) delete data?.isEmailVerified;

        // If email exists in `Partners ` table, send `already-registered?` template `email` to the registering email address.
        const repoPartner = IRC.instance.getResource('Partners');
        const partner: TPartner | null = await repoPartner?.get({ where: { email: data.email } }, true);
        if (partner !== null) {
            sendEmail(PROJ_CONFIG.TAG_ALREADY_REGISTERED_PARTNER_TEMPLATE, data?.email);
        }

        return Promise.resolve({});
        // If email does not exist in `Partners` and `TemporaryPartners`, send `email-verification?` template `email` to the registering email address.

        // 5. If email exists in `TemporaryPartners` table, and `isEmailVerified` is `false`, send `email-verification?` template `email` to the registering email address.
        // 6. If email exists in `TemporaryPartners` table, and `isEmailVerified` is `true`, send `email-verification?` template `email` to the registering email address. This is required as the user needs a valid token to visit the profile registration page, which he didn't do yet.
        // 7. On repeated request against case-6. Always invalidate last token.
        // 9. **FE:** On clicking the email link, and user redirected to the site, Verify the token using `/verify-token` API before loading the UI.
        // 10. **FE:** If token is valid, `PATCH` `TemporaryPartners` to set `isEmailVerified` to `true`.
    } catch (error) {
        return Promise.reject(error);
    }

    // try {
    //     // validate mail; check isAgreedTerms and isAgreedPDSTerms;
    //     const isValidEmail = emailValidation(data.email);
    //     if (!isValidEmail || !data.isAgreedTerms || !data.isAgreedPDSTerms)
    //         throw new Error('All registration terms should be agreed.');

    //     // get partner
    //     const rPartner = IRC.instance.getResource('Partners');
    //     const partner: { count: number; rows: TPartner[] } = await rPartner?.get(
    //         { where: { email: data.email } },
    //         true
    //     );

    //     // if partner exist then send `already-registered` mail to partner using MessageTemplate.
    //     if (partner.count) {
    //         const placeholder: { [key: string]: any } = {
    //             name: 'hasan'
    //         };
    //         await sendEmail(data.email, await getMessageTemplate('already-registered', placeholder));
    //         return partner;
    //     } else {
    //         // if partner not exist then send `registration-page-link` mail to partner using MessageTemplate.
    //         const placeholder: { [key: string]: any } = {
    //             name: 'hasan'
    //         };
    //         await sendEmail(data.email, await getMessageTemplate('registration-page-link', placeholder));
    //         const temporaryPartner = await Model.getModel({ where: { email: data.email } });

    //         // and create temporaryPartner if it not exists.
    //         if (!temporaryPartner) {
    //             const temporaryPartner = await Model.createModel({ email: data.email });
    //             return temporaryPartner;
    //         }
    //         return temporaryPartner;
    //     }
    // } catch (error: any) {
    //     return Promise.reject(error);
    // }
};

Registerer.instance.register('TemporaryPartner', Method.post, logic);
