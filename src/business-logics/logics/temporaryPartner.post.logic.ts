import { IRC } from 'lib-irc';
import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import { PROJ_CONFIG } from '../../config/project.config';
import { sendAnnotatedEmail } from '../functionals/sendAnnotatedEmail';
import { TTemporaryPartner } from '../stubs/temporarypartner.type';
import TokensService from '../../private-modules/tokens/tokens';
import TokenService from '../../private-modules/tokens/tokens';
const logic: Logic<any> = async (req: any, Model: any) => {
    const data: (TTemporaryPartner & { agencyId?: number }) | undefined = { ...req.body, ...req.params };
    const tokenService = new TokenService();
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
        const partner: any = await repoPartner?.get({ query: { query: JSON.stringify({ email: data.email }) } }, true);
        if (partner.count) {
            const annotationData = {};
            await sendAnnotatedEmail(
                PROJ_CONFIG.TAG_ALREADY_REGISTERED_PARTNER_TEMPLATE,
                data.agencyId,
                true,
                annotationData,
                data?.email
            );
            return { existing: true, type: 'partner', partner };
        } else {
            // if partner not exist then send `registration-page-link` mail to partner using MessageTemplate.
            const token = await tokenService.getJWTToken({ email: data.email });
            const annotationData = {
                registrationLink: PROJ_CONFIG.LINK_EMAIL_VERIFICATION_PARTNER + `?token=${token}`
            };
            await sendAnnotatedEmail(
                PROJ_CONFIG.TAG_REGISTRATION_PAGE_LINK_PARTNER_TEMPLATE,
                data.agencyId,
                true,
                annotationData,
                data?.email
            );

            // and create temporaryPartner if it not exists.
            let temporaryPartner = await Model.getModel({ where: { email: data.email } });
            if (!temporaryPartner) {
                temporaryPartner = await Model.createModel(data);
                return { existing: false, temporaryPartner };
            }
            return { existing: true, temporaryPartner };
        }
    } catch (error) {
        return Promise.reject(error);
    }
};

Registerer.instance.register('TemporaryPartner', Method.post, logic);
