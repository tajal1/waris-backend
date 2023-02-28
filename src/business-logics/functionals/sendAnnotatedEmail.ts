import { IRC } from 'lib-irc';
import { PROJ_CONFIG } from '../../config/project.config';
import { replaceAnnotations } from '../../private-modules/replaceAnnotations';
import { sendEmail as sendMail } from './../../private-modules/email/email.service';

/**
 *
 * @param withTemplate name of template
 * @param forAgency
 * @param isAnnotations does the email require replacing annotations
 * @param annotationData data to replace annotations, client should know the set of annotations
 * @param toEmail
 * @param fromEmail?
 * @returns true when successful, Error when fails
 */
export const sendAnnotatedEmail = async (
    withTemplate: string,
    forAgency: number | undefined,
    isAnnotations: boolean,
    annotationData: object,
    toEmail: string,
    fromEmail?: string
): Promise<boolean | Error> => {
    try {
        const repoTemplates = IRC.instance.getResource('Templates');
        // type TTemplateWithAnnotations = {
        //     TMessageTemplate,
        //     templateAnnotations: [TTemplateAnnotation, annotations: TAnnotation],
        // }
        // TODO: declare type
        // FIXME: as there is not templates as of now, we have commented lines 32 to 48. and have sent a simple email.
        // const template: any = repoTemplates?.get({
        //     where: JSON.stringify({ tag: withTemplate, agencyId: forAgency }),
        //     include: JSON.stringify({
        //         model: 'TemplateAnnotation',
        //         as: 'templateAnnotations',
        //         include: { model: 'Annotation', as: 'annotation' }
        //     })
        // });
        // const annotations = [];
        // for (const templateAnnotation of template.templateAnnotations) {
        //     annotations.push(templateAnnotation.annotation);
        // }
        //
        // // taking help from a non-functional module
        // const emailBody = replaceAnnotations(template.msgBody, annotations, annotationData);
        // const emailSubject = replaceAnnotations(template.msgTitle, annotations, annotationData);
        // await sendMail(emailBody, toEmail, fromEmail ? fromEmail : (process.env.MAIL_SENDER_EMAIL as string), emailSubject);

        await sendMail(
            PROJ_CONFIG.DEFAULT_EMAIL_BODY,
            toEmail,
            fromEmail ? fromEmail : (process.env.MAIL_SENDER_EMAIL as string),
            PROJ_CONFIG.DEFAULT_EMAIL_SUBJECT
        );
        return false;
    } catch (error) {
        await sendMail(
            PROJ_CONFIG.DEFAULT_EMAIL_BODY,
            toEmail,
            fromEmail ? fromEmail : (process.env.MAIL_SENDER_EMAIL as string),
            PROJ_CONFIG.DEFAULT_EMAIL_SUBJECT
        );
        return Promise.reject(error);
    }
};
