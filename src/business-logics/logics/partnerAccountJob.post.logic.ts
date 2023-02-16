import { TAgencyJobActionSetting } from './../stubs/agencyjobactionsetting.type';
import { IRC, IResComm } from 'lib-irc';
import { Logic, Registerer, Method } from 'lib-logic-injection-interface';

const createPartnerAccountJob: Logic<any> = async (req: any, Model: any) => {
    let data = { ...req?.body, ...req?.params };

    // Get jobs data for agencyId, agentClientId
    const resJobs: IResComm | undefined = await IRC.instance.getResource('Jobs');
    const jobs: { count: number; rows: TAgencyJobActionSetting[] } = await resJobs?.get(
        { _id: data?.body?.jobId },
        true
    );

    console.log('jobs', jobs);

    // Create job progress with tranact
    // Code remaining

    // Get agencyJobProgressStageStates where tag is 'recommendation' for create jobProgressFlow
    const rAgencyJobActionSettings: IResComm | undefined = await IRC.instance.getResource('AgencyJobActionSettings');

    const agencyJobActionSettings: { count: number; rows: TAgencyJobActionSetting[] } =
        await rAgencyJobActionSettings?.get(
            {
                include: JSON.stringify({
                    model: 'AgencyJobProgressStageState',
                    as: 'srcJobProgressStageState',
                    where: { tag: 'recommendation' }
                })
            },
            true
        );

    const srcJobProgressStageStateId = agencyJobActionSettings?.rows?.[0]?.id;

    // Finally create partner account job with jobProgressId and job Id
    // Code remaining

    return {};
};

Registerer.instance.register('PartnerAccountJob', Method.post, createPartnerAccountJob);
