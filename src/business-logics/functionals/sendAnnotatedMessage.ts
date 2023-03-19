/* eslint-disable */
import { IRC, IResComm } from 'lib-irc'
import { TTemplate } from '../stubs/template.type'
import { API_METHODS, USER_GROUP } from '../../config/constant'
import { TThread } from '../stubs/thread.type'
import { TTemplateAnnotation } from '../stubs/templateannotation.type'
import { TAnnotation } from '../stubs/annotation.type'
import { Transaction } from 'sequelize'
import { replaceAnnotations } from '../../private-modules/replaceAnnotations'
import { TThreadUser } from '../stubs/threaduser.type'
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

export interface annotatedMessageParams {
    withTemplate: string
    forAgency: number | undefined
    isAnnotations: boolean
    annotationData: { [key: string]: any }
    group: string
    ownerId: number
    threadUsers: { id: number; group: string }[]
    customMessageBody?: string | null
    transaction: Transaction
}
export const sendAnnotatedMessage = async (messageParams: annotatedMessageParams): Promise<boolean | Error> => {
    try {
        // const messageBody: string = templates?.msgBody
        let messageBody, messageSubject
        if (messageParams.isAnnotations) {
            const repoTemplates = IRC.instance.getResource('Templates')
            type TTemplateWithAnnotations = TTemplate & {
                templateAnnotations: [TTemplateAnnotation & { annotation: TAnnotation }]
            }
            const template: TTemplateWithAnnotations = await repoTemplates?.get({
                query: {
                    query: JSON.stringify({ tag: messageParams.withTemplate, agencyId: messageParams.forAgency }),
                    include: JSON.stringify({
                        model: 'TemplateAnnotation',
                        as: 'templateAnnotations',
                        include: { model: 'Annotation', as: 'annotation' }
                    })
                }
            })

            const annotations: any = []
            for (const templateAnnotation of template?.templateAnnotations) {
                annotations.push(templateAnnotation.annotation)
            }

            messageBody = replaceAnnotations(template.msgBody, annotations, messageParams.annotationData)
            messageSubject = replaceAnnotations(template.msgTitle, annotations, messageParams.annotationData)
            messageBody = `${messageSubject}\n ${messageBody}`
        } else {
            messageBody = messageParams.customMessageBody
        }

        // STEP: 03
        const resThreads: IResComm | undefined = IRC.instance.getResource('Threads')

        const thread: TThread = await resThreads?.transact(
            API_METHODS.POST,
            {
                agencyId: messageParams.forAgency,
                ownerId: messageParams.ownerId,
                group: messageParams.group
            },
            messageParams.transaction
        )
        const threadId = thread?.id

        const rThreadUser: IResComm | undefined = IRC.instance.getResource('ThreadUsers')
        const threadUsers: any = []
        for (let i = 0; i < messageParams.threadUsers.length; i++) {
            const threadUser: TThreadUser = await rThreadUser?.transact(
                API_METHODS.POST,
                {
                    userId: messageParams.threadUsers[i].id,
                    threadId: thread?.id,
                    group: messageParams.threadUsers[i].group,
                    agencyId: messageParams.forAgency
                    // actions: data.actions,  // TODO: where do I get actions?
                },
                messageParams.transaction
            )
            threadUsers.push(threadUser)
        }

        // STEP: 04
        const resMessageThreads: IResComm | undefined = IRC.instance.getResource('ThreadMessages')

        await resMessageThreads?.transact(
            API_METHODS.POST,
            {
                threadId,
                senderId: messageParams?.ownerId,
                senderGroup: messageParams.group,
                message: messageBody
            },
            messageParams.transaction
        )
        messageParams.transaction?.commit()
        return false
    } catch (error) {
        messageParams.transaction?.rollback()
        return Promise.reject(error)
    }
}
