import { IRC, IResComm } from 'lib-irc'
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { TThreadUser } from '../stubs/threaduser.type'
import { TThread } from '../stubs/thread.type'
import { TMessageRecipientGroup } from '../stubs/messagerecipientgroup.type'
import { TAgentAccountAgency } from '../stubs/agentaccountagency.type'
import { API_METHODS, USER_GROUP } from '../../config/constant'
import { isJSON } from '../../private-modules/isJSON'

const logic: Logic<any> = async (req: any, dbThread: any) => {
    const data: { [key: string]: any } = { ...req.params, ...req.body }
    //STEP 01: Initiate transaction
    const transaction: Transaction = await dbThread.sequelize.transaction()
    try {
        const rMessageRecipientGroup: IResComm | undefined = IRC.instance.getResource('MessageRecipientGroups')
        const rThreadUser: IResComm | undefined = IRC.instance.getResource('ThreadUsers')
        const rAgentAccountAgency: IResComm | undefined = IRC.instance.getResource('AgentAccountAgencies')

        // create Thread and add owner as threadUser
        const thread: TThread = await dbThread.createModel(data, transaction)
        let threadUser: TThreadUser = await rThreadUser?.transact(
            API_METHODS.POST,
            {
                userId: data.ownerId,
                threadId: thread?.id,
                group: data.group
                // actions: data.actions,  // TODO: where do I get actions?
            },
            transaction
        )

        //STEP 02: if messageRecipientGroupId not exist, return Thread;
        if (!data.messageRecipientGroupId && data.group && data.agencyId) {
            await transaction.commit()
            return thread
        }

        //STEP 03: if messageRecipientGroupId in `req.body` get messageRecipientGroup
        const messageRecipientGroup: TMessageRecipientGroup = await rMessageRecipientGroup?.get({
            query: { query: JSON.stringify({ id: data.messageRecipientGroupId }) }
        })
        // if (!messageRecipientGroup) throw new Error('messageRecipientGroupId dose not exist in MessageRecipientGroup')
        if (!isJSON(messageRecipientGroup.receiverAgentAccountAgencyIds))
            throw new Error(
                'messageRecipientGroup.receiverAgentAccountAgencyIds is not in JSON format in MessageRecipientGroup'
            )
        let receiverAgentAccountAgencyIds = JSON.parse(<string>messageRecipientGroup.receiverAgentAccountAgencyIds)

        //STEP 03.01. validate all agentAccountAgencyIds in receiverAgentAccountAgencyIds JSON. Reject if fails.
        const agentAccountAgency: TAgentAccountAgency | any = await rAgentAccountAgency?.get(
            { query: { query: JSON.stringify({ id: receiverAgentAccountAgencyIds }) } },
            true
        )

        if (agentAccountAgency.count != receiverAgentAccountAgencyIds.length)
            throw new Error('messageRecipientGroup.receiverAgentAccountAgencyIds dose not exist in AgentAccountAgency')

        //STEP 03.02: add one request in transaction for every receiverAgentAccountAgencyId in receiverAgentAccountAgencyIds JSON
        const threadUsers = [threadUser]
        // if owner already in receiverAgentAccountAgencyId remove from ids
        if (data?.group == USER_GROUP.AGENT && receiverAgentAccountAgencyIds.includes(data.ownerId)) {
            let removeId: number = receiverAgentAccountAgencyIds.indexOf(data.ownerId)
            receiverAgentAccountAgencyIds.splice(removeId, 1)
        }

        // Process all task in parallel
        await Promise.all(receiverAgentAccountAgencyIds.map(async (agentAccountAgencyId: number) => {
            threadUser = await rThreadUser?.transact(
                API_METHODS.POST,
                {
                    userId: agentAccountAgencyId,
                    threadId: thread?.id,
                    group: USER_GROUP.AGENT // TODO: where do I get a group?x
                    // actions: data.actions,  // TODO: where do I get actions?
                },
                transaction
            )
            threadUsers.push(threadUser)
        }));

        //STEP 04: Commit transaction.
        await transaction.commit()
        //STEP 05: Return thread and thread.threadUsers.
        return { ...JSON.parse(JSON.stringify(thread)), threadUsers }
    } catch (error: any) {
        await transaction.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('Thread', Method.post, logic)
