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
    const t: Transaction = await Model.sequelize.transaction();
    try {
        if (!checkDateIsExpired(data?.body?.expiry)) {
            // STEP: 01 - Get jobs data for agencyId, agentClientId
            const resJobs: IResComm | undefined = await IRC.instance.getResource('Jobs');
            const getJob: any = await resJobs?.get({ where: { _id: data?.body?.jobId } }, true);
            const job = getJob?.rows?.[0];

            // STEP: 02 - Fetch job salesAgent
            let jobSalesAgent: { count: number; rows: TJobSalesAgent[] } = { count: 0, rows: [] };
            if (job) {
                const resJobSalesAgent: IResComm | undefined = IRC.instance.getResource('JobSalesAgents');
                jobSalesAgent = await resJobSalesAgent?.get({ where: { jobId: data?.body?.jobId } }, true);
            }

            const salesAgentAccountAgencyId = jobSalesAgent?.rows?.[0]?.id;

            // STEP: 03 -Job Progress creation
            const resJobProgresses: IResComm | undefined = IRC.instance.getResource('JobProgresses');
            const { jobId, partnerAccountAgencyId, partnerAccountId, approach, expiry } = data?.body;
            const createJobProgress: TJobProgress = await resJobProgresses?.transact(
                API_METHODS.POST,
                {
                    jobId,
                    partnerAccountAgencyId,
                    agencyId: job?.agencyId,
                    agencyClientId: job?.agencyClientId,
                    salesAgentAccountAgencyId,
                    isRecommended: true
                },
                t
            );

            const jobProgressId = createJobProgress?.id;

            // STEP: 04 - Get agencyJobProgressStageStates where tag is 'recommendation' for create jobProgressFlow
            const rAgencyJobActionSettings: IResComm | undefined = await IRC.instance.getResource(
                'AgencyJobActionSettings'
            );

            const agencyJobActionSettings: { count: number; rows: TAgencyJobActionSetting[] } =
                await rAgencyJobActionSettings?.get(
                    {
                        include: JSON.stringify({
                            model: 'AgencyJobProgressStageState',
                            as: 'srcJobProgressStageState',
                            where: { tag: JOB_APPROACH_TYPE.RECOMMENDATION }
                        })
                    },
                    true
                );

            const agencyJobActionSettingId = agencyJobActionSettings?.rows?.[0]?.id;

            // STEP: 04 - Create Job Progress Flow
            const resJobProgressFlow: IResComm | undefined = IRC.instance.getResource('JobProgressFlows');
            if (getUserIdFromTokenPayload(req?.headers?.token) && agencyJobActionSettingId && jobProgressId)
                await resJobProgressFlow?.transact(
                    API_METHODS.POST,
                    {
                        jobProgressId,
                        agencyJobActionSettingId,
                        authorAgentAccountAgencyId: job?.authorAgentAccountAgencyId,
                        lastUpdateUserId: getUserIdFromTokenPayload(req?.headers?.token),
                        lastUpdateUserGroup: USER_GROUP.AGENT
                    },
                    t
                );

            // STEP: 05 - Create partner account job
            const createPartnerAccountJob = await Model.createModel(
                {
                    partnerAccountId,
                    jobId,
                    approach,
                    expiry,
                    jobProgressId,
                    partnerAccountAgencyId
                },
                t
            );

            await t.commit();

            return createPartnerAccountJob;
        } else {
            throw new Error('Recommendation date has been expired!');
        }
    } catch (error) {
        await t.rollback();
        return Promise.reject(error);
    }
};

Registerer.instance.register('PartnerAccountJob', Method.post, createPartnerAccountJob);
