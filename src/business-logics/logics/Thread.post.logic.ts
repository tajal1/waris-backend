import { IRC, IResComm } from 'lib-irc';
import { Logic, Method, Registerer } from 'lib-logic-injection-interface';
import { Transaction } from 'sequelize';
import { TThreadUser } from '../stubs/threaduser.type';
import { TThread } from '../stubs/thread.type';
import { TMessageRecipientGroup } from '../stubs/messagerecipientgroup.type';
import { TAgentAccountAgency } from '../stubs/agentaccountagency.type';

const logic: Logic<any> = async (req: any, dbThread: any) => {
    const data: { [key: string]: any } = { ...req.params, ...req.body };
    //STEP 01: Initiate transaction
    const transaction: Transaction = await dbThread.sequelize.transaction();
    try {
        const rMessageRecipientGroup: IResComm | undefined = IRC.instance.getResource('MessageRecipientGroups');
        const rThreadUser: IResComm | undefined = IRC.instance.getResource('ThreadUsers');
        const rAgentAccountAgency: IResComm | undefined = IRC.instance.getResource('AgentAccountAgencies');

        //STEP 02: if messageRecipientGroupId not exist, create Thread then return;
        if (!data.messageRecipientGroupId && data.group && data.agencyId) {
            const thread: TThread = await dbThread.createModel(data);
            return thread;
        }

        //STEP 03: if messageRecipientGroupId in `req.body` get messageRecipientGroup
        const messageRecipientGroup: TMessageRecipientGroup = await rMessageRecipientGroup?.get({
            params: { id: data.messageRecipientGroupId }
        });
        const receiverAgentAccountAgencyIds = JSON.parse(<string>messageRecipientGroup.receiverAgentAccountAgencyIds);

        //STEP 03.01. validate all agentAccountAgencyIds in receiverAgentAccountAgencyIds JSON. Reject if fails.
        const agentAccountAgency: TAgentAccountAgency | any = await rAgentAccountAgency?.get(
            { query: { query: JSON.stringify({ id: receiverAgentAccountAgencyIds }) } },
            true
        );

        if (agentAccountAgency.count != receiverAgentAccountAgencyIds.length)
            await Promise.reject({ msg: 'agentAccountAgency dose not exist' });

        // Create thread with messageRecipientGroup
        let thread: TThread = await dbThread.createModel(data, transaction);

        //STEP 03.02: add one request in transaction for every receiverAgentAccountAgencyId in receiverAgentAccountAgencyIds JSON
        const threadUsers = [];
        for (let i = 0; i < receiverAgentAccountAgencyIds.length; i++) {
            const threadUser: TThreadUser = await rThreadUser?.transact(
                'POST',
                {
                    userId: receiverAgentAccountAgencyIds[i],
                    threadId: thread?.id,
                    // group: messageRecipientGroup.accessGroups,  // TODO: where do I get a group?
                    agencyId: messageRecipientGroup.agencyId
                    // actions: data.actions,  // TODO: where do I get actions?
                },
                transaction
            );
            threadUsers.push(threadUser);
        }

        //STEP 04: Commit transaction.
        await transaction.commit();
        //STEP 05: Return thread and thread.threadUsers.
        return { ...JSON.parse(JSON.stringify(thread)), threadUsers };
    } catch (error: any) {
        await transaction.rollback();
        return Promise.reject(error);
    }
};

Registerer.instance.register('Thread', Method.post, logic);
