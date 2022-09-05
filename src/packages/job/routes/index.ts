import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import jobsRouter from './api/jobs/jobs';
import jobSalesAgentsRouter from './api/job-sales-agents/job-sales-agents';
import jobRequiredProfessionalSkillsRouter from './api/job-required-professional-skills/job-required-professional-skills';
import agencyJobProgressStagesRouter from './api/agency-job-progress-stages/agency-job-progress-stages';
import agencyJobActionSettingsRouter from './api/agency-job-action-settings/agency-job-action-settings';
import agencyJobProgressStageStatesRouter from './api/agency-job-progress-stage-states/agency-job-progress-stage-states';
import jobProgressesRouter from './api/job-progresses/job-progresses';
import jobProgressFlowsRouter from './api/job-progress-flows/job-progress-flows';
import agencyJobActionSettingActionTransitionsRouter from './api/agency-job-action-setting-action-transitions/agency-job-action-setting-action-transitions';
import jobContractTypesRouter from './api/job-contract-types/job-contract-types';
import jobWorkStylesRouter from './api/job-work-styles/job-work-styles';
import jobProfessionTypesRouter from './api/job-profession-types/job-profession-types';
import jobActionSettingPermissionAgencyRolesRouter from './api/job-action-setting-permission-agency-roles/job-action-setting-permission-agency-roles';
import agencyJobActionSettingGroupsRouter from './api/agency-job-action-setting-groups/agency-job-action-setting-groups';
// add new route

nodeServer.use(jobsRouter);
nodeServer.use(jobSalesAgentsRouter);
nodeServer.use(jobRequiredProfessionalSkillsRouter);
nodeServer.use(agencyJobProgressStagesRouter);
nodeServer.use(agencyJobActionSettingsRouter);
nodeServer.use(agencyJobProgressStageStatesRouter);
nodeServer.use(jobProgressesRouter);
nodeServer.use(jobProgressFlowsRouter);
nodeServer.use(agencyJobActionSettingActionTransitionsRouter);
nodeServer.use(jobContractTypesRouter);
nodeServer.use(jobWorkStylesRouter);
nodeServer.use(jobProfessionTypesRouter);
nodeServer.use(jobActionSettingPermissionAgencyRolesRouter);
nodeServer.use(agencyJobActionSettingGroupsRouter);
// use new route
