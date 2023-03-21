import { checkDateIsExpired } from '../functionals/checkDateIsExpired'
import { TJobSalesAgent } from './../stubs/jobsalesagent.type'
import { TJobProgress } from './../stubs/jobprogress.type'
import { IRC, IResComm } from 'lib-irc'
import { Logic, Method, Registerer } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { getUserIdFromTokenPayload } from '../functionals/getUserIdFromTokenPayload'
import { API_METHODS, JOB_APPROACH_TYPE, TEMPLATE_TAGS, USER_GROUP } from '../../config/constant'
import { TPartner } from '../stubs/partner.type'
import { TPartnerAccount } from '../stubs/partneraccount.type'
import {sendAnnotatedMessage} from "../functionals/sendAnnotatedMessage";
import {PROJ_CONFIG} from "../../config/project.config";
import {TPartnerAccountAgency} from "../stubs/partneraccountagency.type";



const sendJobMessage=(data:any)=>{

}




const createPartnerAccountJob: Logic<any> = async (req: any, Model: any) => {
    const data = { ...req?.body, ...req?.params }
    const transaction: Transaction = await Model.sequelize.transaction()
    const isDateExpired = !checkDateIsExpired(data?.expiry)
    const isRecommended = data?.approach === JOB_APPROACH_TYPE.RECOMMENDATION
    const isApplication = data?.approach === JOB_APPROACH_TYPE.APPLICATION

    // STEP: 01 - Get jobs data for agencyId, agentClientId
    const resJobs: IResComm | undefined = IRC.instance.getResource('Jobs')
    const job: any = await resJobs?.get({ params: { _id: data?.jobId } }, false)
    if (!job) throw new Error('job not exist.')

    const { agencyId, agencyClientId, authorAgentAccountAgencyId } = job

    // Common function for recommend/application
    const handleJobStatus = async () => {
        const approach = data?.approach

        // STEP: 01 - Fetch job salesAgent
        const resJobSalesAgent: IResComm | undefined = IRC.instance.getResource('JobSalesAgents')
        const jobSalesAgent: TJobSalesAgent = await resJobSalesAgent?.get(
            JSON.stringify({ where: { jobId: data?.jobId } }),
            false
        )
        if (!jobSalesAgent) throw new Error('jobSalesAgent not exist.')
        const salesAgentAccountAgencyId = jobSalesAgent?.id

        // STEP: 02 -Job Progress creation
        const { jobId, partnerAccountAgencyId, partnerAccountId, expiry } = data
        const resJobProgresses: IResComm | undefined = IRC.instance.getResource('JobProgresses')

        const jobProgress: TJobProgress = await resJobProgresses?.transact(
            API_METHODS.POST,
            {
                jobId,
                partnerAccountAgencyId,
                agencyId,
                agencyClientId,
                salesAgentAccountAgencyId,
                isRecommended: true
            },
            transaction
        )

        const jobProgressId = jobProgress?.id

        // STEP: 03 - Get agencyJobProgressStageStates where tag is 'recommendation' for create jobProgressFlow
        const rAgencyJobActionSettings: IResComm | undefined = IRC.instance.getResource('AgencyJobActionSettings')

        const agencyJobActionSetting: { count: any; rows: any } = await rAgencyJobActionSettings?.get(
            {
                include: JSON.stringify({
                    model: 'AgencyJobProgressStageState',
                    as: 'srcJobProgressStageState',
                    where: {
                        tag:
                            approach === JOB_APPROACH_TYPE.RECOMMENDATION
                                ? JOB_APPROACH_TYPE.RECOMMENDATION
                                : JOB_APPROACH_TYPE.UNDER_APPLICATION
                    }
                })
            },
            true
        )

        const agencyJobActionSettingId = agencyJobActionSetting?.rows?.[0]?.id

        // STEP: 04 - Create Job Progress Flow
        const resJobProgressFlow: IResComm | undefined = IRC.instance.getResource('JobProgressFlows')

        await resJobProgressFlow?.transact(
            API_METHODS.POST,
            {
                jobProgressId,
                agencyJobActionSettingId,
                authorAgentAccountAgencyId,
                lastUpdateUserId: getUserIdFromTokenPayload(req?.headers?.token),
                lastUpdateUserGroup: USER_GROUP.AGENT
            },
            transaction
        )

        // STEP: 05 - Create partner account job
        const partnerAccountJob = await Model.createModel(
            {
                partnerAccountId,
                jobId,
                approach,
                expiry: approach === JOB_APPROACH_TYPE.RECOMMENDATION ? expiry : null,
                jobProgressId,
                partnerAccountAgencyId
            },
            transaction
        )

        await transaction.commit()

        return partnerAccountJob
    }

    // Check partner job already exit or not
    const handlePartnerJobCreatable = async () => {
        try {
            const partnerAccountJob = await Model.getModel({
                where: {
                    jobId: data?.jobId,
                    partnerAccountId: data?.partnerAccountId,
                    approach: data?.approach
                }
            })
            if (!partnerAccountJob) throw new Error('partnerAccountJob not exist.')

            if (partnerAccountJob !== null) {
                if (isRecommended && checkDateIsExpired(partnerAccountJob?.expiry)) return true
                return false
            }

            return true
        } catch (error) {
            return error
        }
    }

    try {
        const isPartnerJobCreatable = await handlePartnerJobCreatable()

        if (isPartnerJobCreatable) {
            if (isDateExpired && isRecommended) {
                const partnerAccountJob = await handleJobStatus()

                return partnerAccountJob
            } else if (isApplication) {
                const partnerAccountJob = await handleJobStatus()

                /**
                 * SEND EMAIL TO USER
                 */
                // STEP: 01
                const resPartnerBasicProfiles: IResComm | undefined = IRC.instance.getResource('PartnerAccounts')
                const partnerAccount: TPartnerAccount = await resPartnerBasicProfiles?.get(
                    { query: { query: JSON.stringify({ id: data?.partnerAccountId }) } },
                    false
                )
                if (!partnerAccount) throw new Error('partnerAccount not exist.')

                const partnerId: number = partnerAccount?.partnerId

                //STEP: 02
                const respartner: IResComm | undefined = IRC.instance.getResource('Partners')
                const partnerInfo: TPartner = await respartner?.get({ id: partnerId }, false)
                if (!partnerInfo) throw new Error('partnerInfo not exist.')

                const partnerEmail: string = partnerInfo?.email

                //STEP: 03 prepare data for send mail
                /**
                 * SEND MESSAGE TO USER
                 */
                // await sendThreadMessage(
                //     {
                //         partnerAccountId: data?.partnerAccountId,
                //         jobId: data?.jobId,
                //         templateTag: TEMPLATE_TAGS.SYSTEM
                //     },
                //     Model
                // )

                let threadUsers: { id: number | undefined; group: USER_GROUP }[]=[];
                if(data.threadUsers) threadUsers.push(...data.threadUsers)

                const repoPartnerAccountAgencies: IResComm | undefined = IRC.instance.getResource('PartnerAccountAgencies')
                const partnerAccountAgency: TPartnerAccountAgency = await repoPartnerAccountAgencies?.get(
                    { query: { query: JSON.stringify({ id: data?.partnerAccountId }) } },
                    false
                )
                if (!partnerAccountAgency) throw new Error('partnerAccountAgency not exist.')
                threadUsers.push({id:partnerAccountAgency.counselorAgentAccountAgencyId, group:USER_GROUP.AGENT})

                const repoJobSalesAgents: IResComm | undefined = IRC.instance.getResource('JobSalesAgents')
                const jobSalesAgent: TJobSalesAgent = await repoJobSalesAgents?.get(
                    { query: { query: JSON.stringify({ id: data?.jobId }) } },
                    false
                )
                if (!jobSalesAgent) throw new Error('jobSalesAgent not exist.')
                threadUsers.push({id:jobSalesAgent.agentAccountAgencyId, group:USER_GROUP.AGENT})

                if (agencyId && data.partnerAccountId && data.threadUsers) {
                    await sendAnnotatedMessage({
                        templateTag: PROJ_CONFIG.TAG_PARTNER_INVOICE,
                        annotationData: {},
                        agencyId,
                        group: USER_GROUP.PARTNER,
                        ownerId: data.partnerAccountId,
                        threadUsers: data.threadUsers,
                        transaction,
                        customMessageBody: data.customMessageBody
                    })
                }
                return partnerAccountJob
            } else {
                throw new Error('Recommendation date has been expired!')
            }
        } else {
            throw new Error('Partner already assigned')
        }
    } catch (error) {
        await transaction.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('PartnerAccountJob', Method.post, createPartnerAccountJob)
