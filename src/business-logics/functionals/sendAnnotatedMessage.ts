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

export interface annotatedMessageParams {
    agencyId: number | undefined
    templateTag: string
    // isAnnotations: boolean
    annotationData: { [key: string]: any }
    ownerId: number
    group: string
    threadUsers: { id: number; group: string }[]
    customMessageBody?: string | null
    transaction: Transaction
}
export const sendAnnotatedMessage = async (data: annotatedMessageParams): Promise<boolean | Error> => {

    try {
        let messageBody, messageSubject
        if (!data.customMessageBody) {
            const repoTemplates = IRC.instance.getResource('Templates')
            type TTemplateWithAnnotations = TTemplate & {
                templateAnnotations: [TTemplateAnnotation & { annotation: TAnnotation }]
            }
            const template: TTemplateWithAnnotations = await repoTemplates?.get({
                query: {
                    query: JSON.stringify({ tag: data.templateTag, agencyId: data.agencyId }),
                    include: JSON.stringify({
                        model: 'TemplateAnnotation',
                        as: 'templateAnnotations',
                        include: { model: 'Annotation', as: 'annotation' }
                    })
                }
            })
            if (!template) throw new Error('Related email template not exist.')

            const annotations: any = []
            for (const templateAnnotation of template?.templateAnnotations) {
                annotations.push(templateAnnotation.annotation)
            }

            messageBody = replaceAnnotations(template.msgBody, annotations, data.annotationData)
            messageSubject = replaceAnnotations(template.msgTitle, annotations, data.annotationData)
            messageBody = `${messageSubject}\n ${messageBody}`
        } else {
            messageBody = data.customMessageBody
        }

        // STEP: 03
        const resThreads: IResComm | undefined = IRC.instance.getResource('Threads')

        const thread: TThread = await resThreads?.transact(
            API_METHODS.POST,
            {
                agencyId: data.agencyId,
                ownerId: data.ownerId,
                group: data.group
            },
            data.transaction
        )
        if (!thread) throw new Error('thread not create successfully.')

        const threadId = thread?.id

        const rThreadUser: IResComm | undefined = IRC.instance.getResource('ThreadUsers')
        const threadUsers: any = []
        for (let i = 0; i < data.threadUsers.length; i++) {
            const threadUser: TThreadUser = await rThreadUser?.transact(
                API_METHODS.POST,
                {
                    userId: data.threadUsers[i].id,
                    threadId: thread?.id,
                    group: data.threadUsers[i].group,
                    agencyId: data.agencyId
                    // actions: data.actions,  // TODO: where do I get actions?
                },
                data.transaction
            )
            if (!threadUser) throw new Error('threadUser not create successfully.')
            threadUsers.push(threadUser)
        }

        // STEP: 04
        const resMessageThreads: IResComm | undefined = IRC.instance.getResource('ThreadMessages')

        await resMessageThreads?.transact(
            API_METHODS.POST,
            {
                threadId,
                senderId: data?.ownerId,
                senderGroup: data.group,
                message: messageBody
            },
            data.transaction
        )
        return false
    } catch (error) {
        data.transaction?.rollback()
        return Promise.reject(error)
    }
}
