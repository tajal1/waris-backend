import { IRC, IResComm } from 'lib-irc'
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { TThreadUser } from '../stubs/threaduser.type'
import { TThread } from '../stubs/thread.type'
import { TMessageRecipientGroup } from '../stubs/messagerecipientgroup.type'
import { TAgentAccountAgency } from '../stubs/agentaccountagency.type'
import { API_METHODS, USER_GROUP } from '../../config/constant'
import { isJSON } from '../../private-modules/isJSON'

const logic: Logic<any> = async (req: any, Thread: any) => {
    const data: { [key: string]: any } = { ...req.params, ...req.body }
    const transaction: Transaction = await Thread.sequelize.transaction()
    try {
        const rMessageRecipientGroup: IResComm | undefined = IRC.instance.getResource('MessageRecipientGroups')
        const rThreadUser: IResComm | undefined = IRC.instance.getResource('ThreadUsers')
        const rAgentAccountAgency: IResComm | undefined = IRC.instance.getResource('AgentAccountAgencies')
        const thread: TThread = await Thread.createModel(data, transaction)
        const doNotProceed = !data.messageRecipientGroupId && data.group && data.agencyId

        const getReceiverIds = async () => {
            const messageRecipientGroup: TMessageRecipientGroup = await rMessageRecipientGroup?.get({
                query: { query: JSON.stringify({ id: data.messageRecipientGroupId }) }
            })
            if (!isJSON(messageRecipientGroup.receiverAgentAccountAgencyIds)) throw new Error('Invalid fomat')
            let receiverAgentAccountAgencyIds = JSON.parse(<string>messageRecipientGroup.receiverAgentAccountAgencyIds)
            const ownerId = data.ownerId
            return [...receiverAgentAccountAgencyIds, ownerId]
        }
        
        const checkIfAllAgentsExists = async () => {
            const receiverAgentAccountAgencyIds = await getReceiverIds()
            const agentAccountAgency: TAgentAccountAgency | any = await rAgentAccountAgency?.get(
                { query: { query: JSON.stringify({ id: receiverAgentAccountAgencyIds }) } },
                true
            )
            return agentAccountAgency.count != receiverAgentAccountAgencyIds.length
        }
        

        const addUsersToThread = async ({ receiverIds }: { receiverIds: Array<any> }) => {
            const receivers: any[] = []
            await Promise.all(
                receiverIds.map(async (agentAccountAgencyId: number) => {
                    const user = await rThreadUser?.transact(
                        API_METHODS.POST,
                        {
                            userId: agentAccountAgencyId,
                            threadId: thread?.id,
                            group: USER_GROUP.AGENT
                        },
                        transaction
                    )
                    receivers.push(user)
                })
            )
            return receivers
        }

        const allReceiversExists = await checkIfAllAgentsExists()
        if (doNotProceed || !allReceiversExists) {
            await transaction.commit()
            return thread
        }

        const threadMemberIds = await getReceiverIds()
        const threadUsers = await addUsersToThread({ receiverIds: threadMemberIds })

        await transaction.commit()
        return { ...JSON.parse(JSON.stringify(thread)), threadUsers}
    } catch (error: any) {
        await transaction.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('Thread', Method.post, logic)
