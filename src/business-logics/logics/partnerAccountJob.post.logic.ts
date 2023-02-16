import { TAgencyJobActionSetting } from './../stubs/agencyjobactionsetting.type';
import { IRC, IResComm } from 'lib-irc';
import { Logic, Registerer, Method } from 'lib-logic-injection-interface';

const createPartnerAccountJob: Logic<any> = async (req: any, Model: any) => {
    let data = { ...req.body, ...req.params };

    // const rAgencyJobActionSettings: IResComm | undefined = await IRC.instance.getResource('AgencyJobActionSettings');

    // Get agencyJobProgressStageStates where tag is 'recommendation'
    // const agencyJobActionSettings: { count: number; rows: TAgencyJobActionSetting[] } =
    //     await rAgencyJobActionSettings?.get(
    //         {
    //             include: JSON.stringify({
    //                 model: 'AgencyJobProgressStageState',
    //                 as: 'srcJobProgressStageState',
    //                 where: { tag: 'recommendation' }
    //             })
    //         },
    //         true
    //     );

    const rJobs: IResComm | undefined = await IRC.instance.getResource('Jobs');
    console.log('rJobs---', rJobs);
    //: { count: number; rows: TAgencyJobActionSetting[] }
    const jobs = await rJobs?.get({}, true);

    console.log('jobs', jobs);

    // const agencyJobProgressStageState = agencyJobProgressStageStates?.rows?.[0];

    // if (agencyJobProgressStageState?.id && agencyJobProgressStageState?.tag === 'recommendation') {
    //     // Code Here...
    // }

    return {};
};

Registerer.instance.register('PartnerAccountJob', Method.post, createPartnerAccountJob);
