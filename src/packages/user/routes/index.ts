import { NodeServer } from 'lib-node-server'
const nodeServer = NodeServer.server()

import { authenticate } from '../controller/auth/middleware/auth.middleware'

import authRouter from './api/auth/auth'
import authPrivateRouter from './api/auth/authPrivate'
import agencyCompanySettingsRouter from './api/agencyCompanySettings'
import partnerBasicProfilesRouter from './api/partnerBasicProfiles'
import agencyPartnerAccountProfilesRouter from './api/agencyPartnerAccountProfiles'
import agentsRouter from './api/agents'
import agentsValidationRouter from '../validation/routes/agents'
import agentAccountsRouter from './api/agentAccounts'
import agentAccountsValidationRouter from '../validation/routes/agentAccounts'
import agentAccountProfilesRouter from './api/agentAccountProfiles'
import agentAccountProfilesValidationRouter from '../validation/routes/agentAccountProfiles'
import permissionGroupsRouter from './api/permissionGroups'
import permissionGroupsValidationRouter from '../validation/routes/permissionGroups'
import rolesRouter from './api/roles'
import rolesValidationRouter from '../validation/routes/roles'
import rolePermissionsRouter from './api/rolePermissions'
import rolePermissionsValidationRouter from '../validation/routes/rolePermissions'
import agenciesRouter from './api/agencies'
import agenciesValidationRouter from '../validation/routes/agencies'
import agencyRolesRouter from './api/agencyRoles'
import agencyRolesValidationRouter from '../validation/routes/agencyRoles'
import agentAccountAgenciesRouter from './api/agentAccountAgencies'
import agentAccountAgenciesValidationRouter from '../validation/routes/agentAccountAgencies'
import agentAccountAgencyCounselingTimeSlotsRouter from './api/agentAccountAgencyCounselingTimeSlots'
import agentAccountAgencyCounselingTimeSlotsValidationRouter from '../validation/routes/agentAccountAgencyCounselingTimeSlots'
import agentAccountRolesRouter from './api/agentAccountRoles'
import agentAccountRolesValidationRouter from '../validation/routes/agentAccountRoles'
import agencyClientsRouter from './api/agencyClients'
import agencyClientsValidationRouter from '../validation/routes/agencyClients'
import agencyClientContactsRouter from './api/agencyClientContacts'
import agencyClientContactsValidationRouter from '../validation/routes/agencyClientContacts'
import agencyClientMemosRouter from './api/agencyClientMemos'
import agencyClientMemosValidationRouter from '../validation/routes/agencyClientMemos'
import agencyClientContactMemosRouter from './api/agencyClientContactMemos'
import agencyClientContactMemosValidationRouter from '../validation/routes/agencyClientContactMemos'
import agentAccountProfileSharingsRouter from './api/agentAccountProfileSharings'
import agentAccountProfileSharingsValidationRouter from '../validation/routes/agentAccountProfileSharings'
import temporaryPartnersRouter from './api/temporaryPartners'
import temporaryPartnersValidationRouter from '../validation/routes/temporaryPartners'
import partnersRouter from './api/partners'
import partnersValidationRouter from '../validation/routes/partners'
import partnerAccountsRouter from './api/partnerAccounts'
import partnerAccountsValidationRouter from '../validation/routes/partnerAccounts'
import partnerAccountRolesRouter from './api/partnerAccountRoles'
import partnerAccountRolesValidationRouter from '../validation/routes/partnerAccountRoles'
import partnerAccountAgenciesRouter from './api/partnerAccountAgencies'
import partnerAccountAgenciesValidationRouter from '../validation/routes/partnerAccountAgencies'
import partnerAccountAgencyAgentAccountAgencyMemosRouter from './api/partnerAccountAgencyAgentAccountAgencyMemos'
import partnerAccountAgencyAgentAccountAgencyMemosValidationRouter from '../validation/routes/partnerAccountAgencyAgentAccountAgencyMemos'
import educationalDegreesRouter from './api/educationalDegrees'
import educationalDegreesValidationRouter from '../validation/routes/educationalDegrees'
import partnerAccountJobsRouter from './api/partnerAccountJobs'
import partnerAccountJobsValidationRouter from '../validation/routes/partnerAccountJobs'
import partnerAccountJobFavoritesRouter from './api/partnerAccountJobFavorites'
import partnerAccountJobFavoritesValidationRouter from '../validation/routes/partnerAccountJobFavorites'
import partnerAccountResumeAgenciesRouter from './api/partnerAccountResumeAgencies'
import partnerAccountResumeAgenciesValidationRouter from '../validation/routes/partnerAccountResumeAgencies'
import agentAccountAgencyPartnerAccountAgencyFavoritesRouter from './api/agentAccountAgencyPartnerAccountAgencyFavorites'
import agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter from '../validation/routes/agentAccountAgencyPartnerAccountAgencyFavorites'
import meetingSchedulesRouter from './api/meetingSchedules'
import meetingSchedulesValidationRouter from '../validation/routes/meetingSchedules'
import meetingScheduleCoordinationsRouter from './api/meetingScheduleCoordinations'
import meetingScheduleCoordinationsValidationRouter from '../validation/routes/meetingScheduleCoordinations'
import partnerAccountAgencyCounselingMemosRouter from './api/partnerAccountAgencyCounselingMemos'
import partnerAccountAgencyCounselingMemosValidationRouter from '../validation/routes/partnerAccountAgencyCounselingMemos'
import agencyHolidaysRouter from './api/agencyHolidays'
import agencyHolidaysValidationRouter from '../validation/routes/agencyHolidays'
import resourcesRouter from './api/resources'
import resourcesValidationRouter from '../validation/routes/resources'
import permissionGroupResourcesRouter from './api/permissionGroupResources'
import permissionGroupResourcesValidationRouter from '../validation/routes/permissionGroupResources'
import permissionTablesRouter from './api/permissionTables'
import permissionTablesValidationRouter from '../validation/routes/permissionTables'
import permissionGroupTablesRouter from './api/permissionGroupTables'
import permissionGroupTablesValidationRouter from '../validation/routes/permissionGroupTables'
// add new route

// temporarily public
nodeServer.use(partnersValidationRouter)
nodeServer.use(partnersRouter)
nodeServer.use(partnerAccountsValidationRouter)
nodeServer.use(partnerAccountsRouter)
nodeServer.use(agentsValidationRouter)
nodeServer.use(agentsRouter)
nodeServer.use(agentAccountsValidationRouter)
nodeServer.use(agentAccountsRouter)
nodeServer.use(temporaryPartnersValidationRouter)
nodeServer.use(temporaryPartnersRouter)

// public routes
nodeServer.use(authRouter)

// auth middlewares
nodeServer.use(authenticate)

// private routes
nodeServer.use(authPrivateRouter)

nodeServer.use(agencyCompanySettingsRouter)
nodeServer.use(partnerBasicProfilesRouter)
nodeServer.use(agencyPartnerAccountProfilesRouter)
nodeServer.use(agentAccountProfilesValidationRouter)
nodeServer.use(agentAccountProfilesRouter)
nodeServer.use(permissionGroupsValidationRouter)
nodeServer.use(permissionGroupsRouter)
nodeServer.use(rolesValidationRouter)
nodeServer.use(rolesRouter)
nodeServer.use(rolePermissionsValidationRouter)
nodeServer.use(rolePermissionsRouter)
nodeServer.use(agenciesValidationRouter)
nodeServer.use(agenciesRouter)
nodeServer.use(agencyRolesValidationRouter)
nodeServer.use(agencyRolesRouter)
nodeServer.use(agentAccountAgenciesValidationRouter)
nodeServer.use(agentAccountAgenciesRouter)
nodeServer.use(agentAccountAgencyCounselingTimeSlotsValidationRouter)
nodeServer.use(agentAccountAgencyCounselingTimeSlotsRouter)
nodeServer.use(agentAccountRolesValidationRouter)
nodeServer.use(agentAccountRolesRouter)
nodeServer.use(agencyClientsValidationRouter)
nodeServer.use(agencyClientsRouter)
nodeServer.use(agencyClientContactsValidationRouter)
nodeServer.use(agencyClientContactsRouter)
nodeServer.use(agencyClientMemosValidationRouter)
nodeServer.use(agencyClientMemosRouter)
nodeServer.use(agencyClientContactMemosValidationRouter)
nodeServer.use(agencyClientContactMemosRouter)
nodeServer.use(agentAccountProfileSharingsValidationRouter)
nodeServer.use(agentAccountProfileSharingsRouter)
nodeServer.use(partnerAccountRolesValidationRouter)
nodeServer.use(partnerAccountRolesRouter)
nodeServer.use(partnerAccountAgenciesValidationRouter)
nodeServer.use(partnerAccountAgenciesRouter)
nodeServer.use(partnerAccountAgencyAgentAccountAgencyMemosValidationRouter)
nodeServer.use(partnerAccountAgencyAgentAccountAgencyMemosRouter)
nodeServer.use(educationalDegreesValidationRouter)
nodeServer.use(educationalDegreesRouter)
nodeServer.use(partnerAccountJobsValidationRouter)
nodeServer.use(partnerAccountJobsRouter)
nodeServer.use(partnerAccountJobFavoritesValidationRouter)
nodeServer.use(partnerAccountJobFavoritesRouter)
nodeServer.use(partnerAccountResumeAgenciesValidationRouter)
nodeServer.use(partnerAccountResumeAgenciesRouter)
nodeServer.use(agentAccountAgencyPartnerAccountAgencyFavoritesValidationRouter)
nodeServer.use(agentAccountAgencyPartnerAccountAgencyFavoritesRouter)
nodeServer.use(meetingSchedulesValidationRouter)
nodeServer.use(meetingSchedulesRouter)
nodeServer.use(meetingScheduleCoordinationsValidationRouter)
nodeServer.use(meetingScheduleCoordinationsRouter)
nodeServer.use(partnerAccountAgencyCounselingMemosValidationRouter)
nodeServer.use(partnerAccountAgencyCounselingMemosRouter)
nodeServer.use(agencyHolidaysValidationRouter)
nodeServer.use(agencyHolidaysRouter)
nodeServer.use(resourcesValidationRouter)
nodeServer.use(resourcesRouter)
nodeServer.use(permissionGroupResourcesValidationRouter)
nodeServer.use(permissionGroupResourcesRouter)
nodeServer.use(permissionTablesValidationRouter)
nodeServer.use(permissionTablesRouter)
nodeServer.use(permissionGroupTablesValidationRouter)
nodeServer.use(permissionGroupTablesRouter)
// use new route
