import { IRC, IResComm } from 'lib-irc'
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { TThreadUser } from '../stubs/threaduser.type'
import { TThread } from '../stubs/thread.type'
import { TMessageRecipientGroup } from '../stubs/messagerecipientgroup.type'
import { TAgentAccountAgency } from '../stubs/agentaccountagency.type'
import { API_METHODS, USER_GROUP } from '../../config/constant'
import { isJSON } from '../../private-modules/isJSON'
import { getUniqueArray } from '../../private-modules/arrayUtills'

const rAgentAccountAgency: IResComm | undefined = IRC.instance.getResource('AgentAccountAgencies')
const rMessageRecipientGroup: IResComm | undefined = IRC.instance.getResource('MessageRecipientGroups')
const rThreadUser: IResComm | undefined = IRC.instance.getResource('ThreadUsers')
type ThreadUserType = {
    id: number
    group: USER_GROUP
}

interface IAddUsersToThread {
    threadUsers: Array<ThreadUserType>
    transaction: Transaction
    threadId: number
}

const checkIfAllAgentsExists = async (receiverAgentAccountAgencyIds: Array<number>) => {
    const agentAccountAgency: TAgentAccountAgency | any = await rAgentAccountAgency?.get(
        { query: { query: JSON.stringify({ id: receiverAgentAccountAgencyIds }) } },
        true
    )
    return agentAccountAgency.count == receiverAgentAccountAgencyIds.length
}

const getReceiverIds = async (messageRecipientGroupId: number, owner: ThreadUserType) => {
    const messageRecipientGroup: TMessageRecipientGroup = await rMessageRecipientGroup?.get({
        query: { query: JSON.stringify({ id: messageRecipientGroupId }) }
    })
    if (!isJSON(messageRecipientGroup.receiverAgentAccountAgencyIds)) throw new Error('Invalid format')
    let receiverAgentAccountAgencyIds: Array<number> = JSON.parse(
        <string>messageRecipientGroup.receiverAgentAccountAgencyIds
    )
    const allReceiversExists = await checkIfAllAgentsExists(receiverAgentAccountAgencyIds)
    if (!allReceiversExists) {
        throw new Error('receiver ids not valid')
    }
    const receiverIds: Array<ThreadUserType> = receiverAgentAccountAgencyIds.map((d: any) => ({
        id: d,
        group: USER_GROUP.AGENT
    }))
    const uniqueReceiverIds: Array<ThreadUserType> = getUniqueArray([...receiverIds, owner])
    return uniqueReceiverIds
}

const addUsersToThread = async ({ threadUsers, transaction, threadId }: IAddUsersToThread) => {
    const receivers: any[] = []
    await Promise.all(
        threadUsers.map(async (threadUser: ThreadUserType) => {
            const user: TThreadUser = await rThreadUser?.transact(
                API_METHODS.POST,
                {
                    userId: threadUser.id,
                    threadId,
                    group: threadUser.group
                },
                transaction
            )
            receivers.push(user)
        })
    )
    return receivers
}

const logic: Logic<any> = async (req: any, Thread: any) => {
    const data: { [key: string]: any } = { ...req.params, ...req.body }
    const transaction: Transaction = await Thread.sequelize.transaction()
    try {
        const thread: TThread = await Thread.createModel(data, transaction)
        const doNotProceed = !data.messageRecipientGroupId && data.group && data.agencyId
        if (doNotProceed) {
            const ownerAsThreadUser = await addUsersToThread({
                threadUsers: [{ id: data.ownerId, group: data.group }],
                transaction,
                threadId: thread.id
            })
            await transaction.commit()
            return { ...JSON.parse(JSON.stringify(thread)), threadUsers: ownerAsThreadUser }
        }
        const threadMemberIds = await getReceiverIds(data.messageRecipientGroupId, {
            id: data.ownerId,
            group: data.group
        })
        const threadUsers = await addUsersToThread({ threadUsers: threadMemberIds, transaction, threadId: thread.id })
        await transaction.commit()
        return { ...JSON.parse(JSON.stringify(thread)), threadUsers }
    } catch (error: any) {
        await transaction.rollback()
        return error
    }
}

Registerer.instance.register('Thread', Method.post, logic)
