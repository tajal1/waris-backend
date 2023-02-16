import { TMessageTemplate } from './../stubs/messagetemplate.type';
import { TTemplateAnnotation } from './../stubs/templateannotation.type';
import { sendEmail as sendMail } from './../../private-modules/email/email.service';
import { IRC } from 'lib-irc';
import { replaceAnnotations } from '../../private-modules/replaceAnnotations';
/**
 *
 * @param withTemplate name of template
 * @param isAnnotations does the email require replacing annotations
 * @param annotationData data to replace annotations, client should know the set of annotations
 * @param toEmail
 * @param fromEmail
 * @returns true when successful, Error when fails
 */
export const sendAnnotatedEmail = (
    withTemplate: string,
    forAgency: number,
    isAnnotations: boolean,
    annotationData: object,
    toEmail: string,
    fromEmail?: string
): boolean | Error => {
    const repoTemplates = IRC.instance.getResource('Templates');
    // type TTemplateWithAnnotations = {
    //     TMessageTemplate,
    //     templateAnnotations: [TTemplateAnnotation, annotations: TAnnotation],
    // }
    // TODO: declare type
    const template: any = repoTemplates?.get({
        where: JSON.stringify({ tag: withTemplate, agencyId: forAgency }),
        include: JSON.stringify({
            model: 'TemplateAnnotation',
            as: 'templateAnnotations',
            include: { model: 'Annotation', as: 'annotation' }
        })
    });
    const annotations = [];
    for (const templateAnnotation of template.templateAnnotations) {
        annotations.push(templateAnnotation.annotation);
    }
    const emailBody = replaceAnnotations(template.msgBody, annotations, annotationData);
    const emailSubject = replaceAnnotations(template.msgTitle, annotations, annotationData);
    // // taking help from a non-functional module
    sendMail(toEmail, emailBody, undefined, emailSubject);

    return false;
};

// // with the help of IRC
// const emailTemplate = someOne.getEmailTemplate('already-registered', includeAnnotations: true);
// // taking help from a non-functional module
// const prepEmail = someoneElse.replaceAnnotations(emailTemplate, annotations, data);
// // taking help from a non-functional module
// emailSender.send(prepEmail, data?.email);

/**
 * @param withTemplate name of template
 * @param toEmail
 * @param fromEmail
 * @returns true when successful, Error when fails
 */
export const sendEmail = (withTemplate: string, forAgency: number, toEmail: string, fromEmail?: string): boolean => {
    try {
        const repoTemplates = IRC.instance.getResource('Templates');
        const template = repoTemplates?.get({ where: JSON.stringify({ tag: withTemplate, agencyId: forAgency }) });
        sendMail(toEmail, template.msgBody, undefined, template.msgTitle);
        return true;
    } catch (error) {
        return false;
    }
};
