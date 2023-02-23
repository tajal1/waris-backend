import { checkDateIsExpired } from '../functionals/checkDateIsExpired';
import { TJobSalesAgent } from './../stubs/jobsalesagent.type';
import { TJobProgress } from './../stubs/jobprogress.type';
import { TAgencyJobActionSetting } from './../stubs/agencyjobactionsetting.type';
import { IRC, IResComm } from 'lib-irc';
import { Logic, Registerer, Method } from 'lib-logic-injection-interface';
import { Transaction } from 'sequelize';
import { getUserIdFromTokenPayload } from '../functionals/getUserIdFromTokenPayload';
import { API_METHODS, JOB_APPROACH_TYPE, USER_GROUP } from '../../config/constant';

const createPartnerAccountJob: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params };
    const transaction: Transaction = await Model.sequelize.transaction();

    try {
        if (!checkDateIsExpired(data?.expiry)) {
            // STEP: 01 - Get jobs data for agencyId, agentClientId
            const resJobs: IResComm | undefined = IRC.instance.getResource('Jobs');
            const job: any = await resJobs?.get({ params: { _id: data?.jobId } }, false);

            // STEP: 02 - Fetch job salesAgent
            const resJobSalesAgent: IResComm | undefined = IRC.instance.getResource('JobSalesAgents');
            const jobSalesAgent = await resJobSalesAgent?.get({ where: { jobId: data?.jobId } }, false);

            const salesAgentAccountAgencyId = jobSalesAgent?.id;

            // STEP: 03 -Job Progress creation
            const resJobProgresses: IResComm | undefined = IRC.instance.getResource('JobProgresses');
            const { jobId, partnerAccountAgencyId, partnerAccountId, approach, expiry } = data?.body;

            const jobProgress: TJobProgress = await resJobProgresses?.transact(
                API_METHODS.POST,
                {
                    jobId,
                    partnerAccountAgencyId,
                    agencyId: job?.agencyId,
                    agencyClientId: job?.agencyClientId,
                    salesAgentAccountAgencyId,
                    isRecommended: true
                },
                transaction
            );

            const jobProgressId = jobProgress?.id;

            // STEP: 04 - Get agencyJobProgressStageStates where tag is 'recommendation' for create jobProgressFlow
            const rAgencyJobActionSettings: IResComm | undefined = IRC.instance.getResource('AgencyJobActionSettings');

            const agencyJobActionSettings: TAgencyJobActionSetting = await rAgencyJobActionSettings?.get(
                {
                    include: JSON.stringify({
                        model: 'AgencyJobProgressStageState',
                        as: 'srcJobProgressStageState',
                        where: { tag: JOB_APPROACH_TYPE.RECOMMENDATION }
                    })
                },
                false
            );

            const agencyJobActionSettingId = agencyJobActionSettings?.id;

            // STEP: 04 - Create Job Progress Flow
            const resJobProgressFlow: IResComm | undefined = IRC.instance.getResource('JobProgressFlows');
            await resJobProgressFlow?.transact(
                API_METHODS.POST,
                {
                    jobProgressId,
                    agencyJobActionSettingId,
                    authorAgentAccountAgencyId: job?.authorAgentAccountAgencyId,
                    lastUpdateUserId: getUserIdFromTokenPayload(req?.headers?.token),
                    lastUpdateUserGroup: USER_GROUP.AGENT
                },
                transaction
            );

            // STEP: 05 - Create partner account job
            const partnerAccountJob = await Model.createModel(
                {
                    partnerAccountId,
                    jobId,
                    approach,
                    expiry,
                    jobProgressId,
                    partnerAccountAgencyId
                },
                transaction
            );

            await transaction.commit();

            return partnerAccountJob;
        } else {
            throw new Error('Recommendation date has been expired!');
        }
    } catch (error) {
        await transaction.rollback();
        return Promise.reject(error);
    }
};

Registerer.instance.register('PartnerAccountJob', Method.post, createPartnerAccountJob);
