import { IRC } from 'lib-irc'
import { sendEmail as sendMail } from './../../private-modules/email/email.service'
import { replaceAnnotations } from '../../private-modules/replaceAnnotations'
import { TTemplateAnnotation } from '../stubs/templateannotation.type'
import { TAnnotation } from '../stubs/annotation.type'
import { TTemplate } from '../stubs/template.type'

/**
 *
 * @param withTemplate name of template
 * @param forAgency
 * @param isAnnotations does the email require replacing annotations
 * @param annotationData data to replace annotations, client should know the set of annotations
 * @param toEmail
 * @param fromEmail??
 * @returns true when successful, Error when fails
 */
export const sendAnnotatedEmail = async (
    withTemplate: string,
    forAgency: number | undefined,
    isAnnotations: boolean,
    annotationData: { [key: string]: any },
    toEmail: any,
    fromEmail?: string
): Promise<boolean | Error> => {
    try {
        const repoTemplates = IRC.instance.getResource('Templates')
        type TTemplateWithAnnotations = TTemplate & {
            templateAnnotations: [TTemplateAnnotation & { annotation: TAnnotation }]
        }
        const template: TTemplateWithAnnotations = await repoTemplates?.get({
            query: {
                query: JSON.stringify({ tag: withTemplate, agencyId: forAgency }),
                include: JSON.stringify({
                    model: 'TemplateAnnotation',
                    as: 'templateAnnotations',
                    include: { model: 'Annotation', as: 'annotation' }
                })
            }
        })
        if (!template) throw new Error('Related email template not exist.')

        const annotations = []
        for (const templateAnnotation of template.templateAnnotations) {
            annotations.push(templateAnnotation.annotation)
        }

        // taking help from a non-functional module
        const emailBody = replaceAnnotations(template.msgBody, annotations, annotationData)
        const emailSubject = replaceAnnotations(template.msgTitle, annotations, annotationData)
        await sendMail(
            emailBody,
            toEmail,
            fromEmail ? fromEmail : (process.env.MAIL_SENDER_EMAIL as string),
            emailSubject
        )
        return false
    } catch (error) {
        return Promise.reject(error)
    }
}
