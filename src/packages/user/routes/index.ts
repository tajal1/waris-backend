import { NodeServer } from 'lib-node-server';
const nodeServer = NodeServer.server();

import { authenticate } from '../controller/auth/middleware/auth.middleware';
import { validate } from '../validation/validationMiddleware';

import authRouter from './api/auth/auth';
import authPrivateRouter from './api/auth/authPrivate';
import partnersRouter from './api/partners/partners';
import partnerAccountsRouter from './api/partner-accounts/partner-accounts';
import agenciesRouter from './api/agencies/agencies';
import partnerAccountAgenciesRouter from './api/partner-account-agencies/partner-account-agencies';
import partnerAccountProfilesRouter from './api/partner-account-profiles/partner-account-profiles';
import agentsRouter from './api/agents/agents';
import agentAccountsRouter from './api/agent-accounts/agent-accounts';
import agentAccountAgenciesRouter from './api/agent-account-agencies/agent-account-agencies';
import agentAccountProfilesRouter from './api/agent-account-profiles/agent-account-profiles';
import agencyClientsRouter from './api/agency-clients/agency-clients';
import agencyClientContactsRouter from './api/agency-client-contacts/agency-client-contacts';
import partnerAccountProfileEducationsRouter from './api/partner-account-profile-educations/partner-account-profile-educations';
import educationalDegreesRouter from './api/educational-degrees/educational-degrees';
import partnerAccountProfileWorksRouter from './api/partner-account-profile-works/partner-account-profile-works';
import partnerAccountAgencyDetailedProfilesRouter from './api/partner-account-agency-detailed-profiles/partner-account-agency-detailed-profiles';
import partnerAccountJobRecommendationsRouter from './api/partner-account-job-recommendations/partner-account-job-recommendations';
import partnerAccountJobFavoritesRouter from './api/partner-account-job-favorites/partner-account-job-favorites';
import partnerAccountResumeAgenciesRouter from './api/partner-account-resume-agencies/partner-account-resume-agencies';
import partnerAccountProfileProfessionalSkillsRouter from './api/partner-account-profile-professional-skills/partner-account-profile-professional-skills';
import temporaryPartnersRouter from './api/temporary-partners/temporary-partners';
import partnerAccountProfileAgenciesRouter from './api/partner-account-profile-agencies/partner-account-profile-agencies';
import permissionGroupsRouter from './api/permission-groups/permission-groups';
import rolesRouter from './api/roles/roles';
import partnerAccountRolesRouter from './api/partner-account-roles/partner-account-roles';
import permissionTablesRouter from './api/permission-tables/permission-tables';
import permissionGroupTablesRouter from './api/permission-group-tables/permission-group-tables';
import rolePermissionsRouter from './api/role-permissions/role-permissions';
import agencyProfessionalSkillsRouter from './api/agency-professional-skills/agency-professional-skills';
import agencySkillLevelsRouter from './api/agency-skill-levels/agency-skill-levels';
import partnerAccountAgencyAgentAccountAgencyMemosRouter from './api/partner-account-agency-agent-account-agency-memos/partner-account-agency-agent-account-agency-memos';
import agencyProfessionalSkillAgencySkillLevelsRouter from './api/agency-professional-skill-agency-skill-levels/agency-professional-skill-agency-skill-levels';
import agencyRolePermissionsRouter from './api/agency-role-permissions/agency-role-permissions';
import agentAccountAgencyRolePermissionsRouter from './api/agent-account-agency-role-permissions/agent-account-agency-role-permissions';
import agencyClientMemosRouter from './api/agency-client-memos/agency-client-memos';
import agentAccountProfileSharingsRouter from './api/agent-account-profile-sharings/agent-account-profile-sharings';
import agencyClientContactMemosRouter from './api/agency-client-contact-memos/agency-client-contact-memos';
import agencyCompanySettingsRouter from './api/agency-company-settings/agency-company-settings';
import agentAccountAgencyCounselingTimesSlotsRouter from './api/agent-account-agency-counseling-times-slots/agent-account-agency-counseling-times-slots';
import meetingSchedulesRouter from './api/meeting-schedules/meeting-schedules';
import meetingScheduleArrangementsRouter from './api/meeting-schedule-arrangements/meeting-schedule-arrangements';
import meetingScheduleArrangementChoicesRouter from './api/meeting-schedule-arrangement-choices/meeting-schedule-arrangement-choices';
// add new route

// temporarily public
nodeServer.use(partnersRouter);
nodeServer.use(partnerAccountsRouter);
nodeServer.use(agentsRouter);
nodeServer.use(agentAccountsRouter);

// public routes
nodeServer.use(authRouter);

// auth middlewares
// nodeServer.use(authenticate);

// validate request
// nodeServer.use(validate);

// private routes
nodeServer.use(authPrivateRouter);
nodeServer.use(agenciesRouter);
nodeServer.use(partnerAccountAgenciesRouter);
nodeServer.use(partnerAccountProfilesRouter);
nodeServer.use(agentAccountAgenciesRouter);
nodeServer.use(agentAccountProfilesRouter);
nodeServer.use(agencyClientsRouter);
nodeServer.use(agencyClientContactsRouter);
nodeServer.use(partnerAccountProfileEducationsRouter);
nodeServer.use(educationalDegreesRouter);
nodeServer.use(partnerAccountProfileWorksRouter);
nodeServer.use(partnerAccountAgencyDetailedProfilesRouter);
nodeServer.use(partnerAccountJobRecommendationsRouter);
nodeServer.use(partnerAccountJobFavoritesRouter);
nodeServer.use(partnerAccountResumeAgenciesRouter);
nodeServer.use(partnerAccountProfileProfessionalSkillsRouter);
nodeServer.use(temporaryPartnersRouter);
nodeServer.use(partnerAccountProfileAgenciesRouter);
nodeServer.use(permissionGroupsRouter);
nodeServer.use(rolesRouter);
nodeServer.use(partnerAccountRolesRouter);
nodeServer.use(permissionTablesRouter);
nodeServer.use(permissionGroupTablesRouter);
nodeServer.use(rolePermissionsRouter);
nodeServer.use(agencyProfessionalSkillsRouter);
nodeServer.use(agencySkillLevelsRouter);
nodeServer.use(partnerAccountAgencyAgentAccountAgencyMemosRouter);
nodeServer.use(agencyProfessionalSkillAgencySkillLevelsRouter);
nodeServer.use(agencyRolePermissionsRouter);
nodeServer.use(agentAccountAgencyRolePermissionsRouter);
nodeServer.use(agencyClientMemosRouter);
nodeServer.use(agentAccountProfileSharingsRouter);
nodeServer.use(agencyClientContactMemosRouter);
nodeServer.use(agencyCompanySettingsRouter);
nodeServer.use(agentAccountAgencyCounselingTimesSlotsRouter);
nodeServer.use(meetingSchedulesRouter);
nodeServer.use(meetingScheduleArrangementsRouter);
nodeServer.use(meetingScheduleArrangementChoicesRouter);
// use new route
