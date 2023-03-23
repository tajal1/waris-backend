import { IRC, IResComm } from 'lib-irc'
import { Logic, Registerer, Method } from 'lib-logic-injection-interface'
import { Transaction } from 'sequelize'
import { getUserIdFromTokenPayload } from '../functionals/getUserIdFromTokenPayload'
import { TAgencyJobActionSetting } from '../stubs/agencyjobactionsetting.type'
import { USER_GROUP } from '../../config/constant'
import { TJobProgressFlow } from '../stubs/jobprogressflow.type'
import { TAgencyJobActionSettingActionTransition } from '../stubs/agencyjobactionsettingactiontransition.type'

export const logic: Logic<any> = async (req: any, Model: any) => {
    const t: Transaction = await Model.sequelize.transaction()
    const { jobProgressId, id: jobProgressFlowId } = req?.params

    try {
        // STEP: 01 - Get the agencyJobActionSettingId from jobProgressFlow for update
        const jobProgressFlow: TJobProgressFlow = await Model.getModel({ where: req?.params })
        const agencyJobActionSettingId = jobProgressFlow?.agencyJobActionSettingId
        const authorAccountAgencyId = jobProgressFlow?.authorAgentAccountAgencyId

        // STEP: 02 - Transaction: Update JobProgressFlow
        if (getUserIdFromTokenPayload(req?.headers?.token) && agencyJobActionSettingId) {
            await Model.updateModel(
                jobProgressFlow,
                {
                    ...req?.body,
                    lastUpdateUserId: getUserIdFromTokenPayload(req?.headers?.token),
                    lastUpdateUserGroup: USER_GROUP.PARTNER
                },
                t
            )
        }

        // STEP: 03 - Get destJobProgressStageStateId from AgencyJobActionSettingActionTransition
        const agencyJobActionSetting: IResComm | undefined = IRC.instance.getResource('AgencyJobActionSettings')
        const rJobActionTransitions: {
            count: number
            rows: TAgencyJobActionSetting &
                { agencyJobActionSettingActionTransitions: TAgencyJobActionSettingActionTransition[] }[]
        } = await agencyJobActionSetting?.get(
            {
                include: JSON.stringify({
                    model: 'AgencyJobActionSettingActionTransition',
                    as: 'agencyJobActionSettingActionTransitions',
                    where: { agencyJobActionSettingId }
                })
            },
            true
        )
        const destId =
            rJobActionTransitions?.rows[0]?.agencyJobActionSettingActionTransitions[0]?.destJobProgressStageStateId

        // STEP: 04 - Get the AgencyJobActionSettingId for the destJobProgressStageStateId to create next JobProgressFlow
        const rAgencyJobActionSettings: { count: number; rows: TAgencyJobActionSetting[] } =
            await agencyJobActionSetting?.get(
                {
                    where: { srcJobProgressStageStateId: destId }
                },
                true
            )
        const nextAgencyJobActionSettingId = rAgencyJobActionSettings?.rows[0]?.id

        // STEP: 05 - Transaction: Create next JobProgressFlow
        let nextJobProgressFlow
        if (getUserIdFromTokenPayload(req?.headers?.token) && nextAgencyJobActionSettingId && jobProgressId) {
            nextJobProgressFlow = await Model?.createModel(
                jobProgressFlow,
                {
                    jobProgressId,
                    authorAccountAgencyId,
                    agencyJobActionSettingId: nextAgencyJobActionSettingId,
                    previousJobProgressFlowId: jobProgressFlowId,
                    lastUpdateUserId: getUserIdFromTokenPayload(req?.headers?.token),
                    lastUpdateUserGroup: USER_GROUP.PARTNER
                },
                t
            )
        }

        await t.commit()
        return nextJobProgressFlow
    } catch (error) {
        await t.rollback()
        return Promise.reject(error)
    }
}

Registerer.instance.register('JobProgressFlow', Method.patch, logic)
