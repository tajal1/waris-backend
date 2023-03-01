import { IResComm, IRC } from 'lib-irc';
import { Transaction } from 'sequelize';
import { API_METHODS, TEMPLATE_TAGS, USER_GROUP } from '../../config/constant';
import { TTemplate } from '../stubs/template.type';
import { TThread } from '../stubs/thread.type';

export const sendThreadMessage = async (data: any, Model: any) => {
    const transaction: Transaction = await Model.sequelize.transaction();
    try {
        // STEP: 01
        const resJobs: IResComm | undefined = IRC.instance.getResource('Jobs');

        const job: any = await resJobs?.get({ params: { _id: data.jobId } }, false);
        const agencyId = job?.agencyId;

        // STEP: 02
        const repoTemplates: IResComm | undefined = IRC.instance.getResource('Templates');

        const templates: TTemplate = await repoTemplates?.get(
            { query: { query: JSON.stringify({ tag: TEMPLATE_TAGS.SYSTEM }) } },
            false
        );

        const messageBody: string = templates?.msgBody;

        // STEP: 03
        const resThreads: IResComm | undefined = IRC.instance.getResource('Threads');

        const thread: TThread = await resThreads?.transact(
            API_METHODS.POST,
            {
                agencyId,
                ownerId: data?.partnerAccountId,
                group: USER_GROUP.SYSTEM
            },
            transaction
        );
        const threadId = thread?.id;

        // STEP: 04
        const resMessageThreads: IResComm | undefined = IRC.instance.getResource('ThreadMessages');

        await resMessageThreads?.transact(
            API_METHODS.POST,
            {
                threadId,
                senderId: data?.partnerAccountId,
                group: USER_GROUP.SYSTEM,
                message: messageBody
            },
            transaction
        );
        await transaction.commit();
    } catch (error) {
        await transaction.rollback();
        return Promise.reject(error);
    }
};
