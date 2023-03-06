import { NodeServer } from 'lib-node-server'
const nodeServer = NodeServer.server()

import jobSalesAgentsRouter from './api/jobSalesAgents'
import jobSalesAgentsValidationRouter from '../validation/routes/jobSalesAgents'
import agencyJobActionSettingGroupsRouter from './api/agencyJobActionSettingGroups'
import agencyJobActionSettingGroupsValidationRouter from '../validation/routes/agencyJobActionSettingGroups'
import agencyJobProgressStagesRouter from './api/agencyJobProgressStages'
import agencyJobProgressStagesValidationRouter from '../validation/routes/agencyJobProgressStages'
import agencyJobProgressStageStatesRouter from './api/agencyJobProgressStageStates'
import agencyJobProgressStageStatesValidationRouter from '../validation/routes/agencyJobProgressStageStates'
import agencyJobActionSettingsRouter from './api/agencyJobActionSettings'
import agencyJobActionSettingsValidationRouter from '../validation/routes/agencyJobActionSettings'
import agencyJobActionSettingActionTransitionsRouter from './api/agencyJobActionSettingActionTransitions'
import agencyJobActionSettingActionTransitionsValidationRouter from '../validation/routes/agencyJobActionSettingActionTransitions'
import agencyJobActionSettingPermissionAgencyRolesRouter from './api/agencyJobActionSettingPermissionAgencyRoles'
import agencyJobActionSettingPermissionAgencyRolesValidationRouter from '../validation/routes/agencyJobActionSettingPermissionAgencyRoles'
import jobProgressesRouter from './api/jobProgresses'
import jobProgressesValidationRouter from '../validation/routes/jobProgresses'
import jobProgressFlowsRouter from './api/jobProgressFlows'
import jobProgressFlowsValidationRouter from '../validation/routes/jobProgressFlows'
import contractsRouter from './api/contracts'
import contractsValidationRouter from '../validation/routes/contracts'
import jobProgressEvaluationsRouter from './api/jobProgressEvaluations'
import jobProgressEvaluationsValidationRouter from '../validation/routes/jobProgressEvaluations'
import jobProgressMemosRouter from './api/jobProgressMemos'
import jobProgressMemosValidationRouter from '../validation/routes/jobProgressMemos'
import jobsRouter from './api/jobs'
import contractMemosRouter from './api/contractMemos'
import contractMemosValidationRouter from '../validation/routes/contractMemos'
import operationReportsRouter from './api/operationReports'
import operationReportsValidationRouter from '../validation/routes/operationReports'
import partnerContractIntentionsRouter from './api/partnerContractIntentions'
import partnerContractIntentionsValidationRouter from '../validation/routes/partnerContractIntentions'
// add new route

nodeServer.use(jobSalesAgentsValidationRouter)
nodeServer.use(jobSalesAgentsRouter)
nodeServer.use(agencyJobActionSettingGroupsValidationRouter)
nodeServer.use(agencyJobActionSettingGroupsRouter)
nodeServer.use(agencyJobProgressStagesValidationRouter)
nodeServer.use(agencyJobProgressStagesRouter)
nodeServer.use(agencyJobProgressStageStatesValidationRouter)
nodeServer.use(agencyJobProgressStageStatesRouter)
nodeServer.use(agencyJobActionSettingsValidationRouter)
nodeServer.use(agencyJobActionSettingsRouter)
nodeServer.use(agencyJobActionSettingActionTransitionsValidationRouter)
nodeServer.use(agencyJobActionSettingActionTransitionsRouter)
nodeServer.use(agencyJobActionSettingPermissionAgencyRolesValidationRouter)
nodeServer.use(agencyJobActionSettingPermissionAgencyRolesRouter)
nodeServer.use(jobProgressesValidationRouter)
nodeServer.use(jobProgressesRouter)
nodeServer.use(jobProgressFlowsValidationRouter)
nodeServer.use(jobProgressFlowsRouter)
nodeServer.use(contractsValidationRouter)
nodeServer.use(contractsRouter)
nodeServer.use(jobProgressEvaluationsValidationRouter)
nodeServer.use(jobProgressEvaluationsRouter)
nodeServer.use(jobProgressMemosValidationRouter)
nodeServer.use(jobProgressMemosRouter)
nodeServer.use(jobsRouter)
nodeServer.use(contractMemosValidationRouter)
nodeServer.use(contractMemosRouter)
nodeServer.use(operationReportsValidationRouter)
nodeServer.use(operationReportsRouter)
nodeServer.use(partnerContractIntentionsValidationRouter)
nodeServer.use(partnerContractIntentionsRouter)
// use new route
