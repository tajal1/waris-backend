export const auth = {
    // Partners auth apis
    PARTNER_LOGIN: '/api/auth/partner/login',
    PARTNER_GET_ME: '/api/auth/partner/me',
    PARTNER_TOKEN: '/api/auth/partner/token',
    PARTNER_VERIFY_TOKEN: '/api/auth/partner/verify-token',

    // Agency auth apis
    AGENCY_LOGIN: '/api/auth/agent/login',
    AGENCY_GET_ME: '/api/auth/agent/me',
    AGENCY_TOKEN: '/api/auth/agent/token',
    AGENCY_VERIFY_TOKEN: '/api/auth/agent/verify-token',

    LOGOUT: '/api/auth/logout',
    REGISTER: '/api/auth/register',
    SET_PASSWORD: '/api/auth/set-password',
    RESEND_VERIFICATION: '/api/auth/resend-verification',
    FORGOT_PASSWORD: '/api/auth/forgot-password',
    RESET_PASSWORD: '/api/auth/reset-password',
    UPDATE_ME: '/api/auth/me'
};
export const agencyCompanySettings = {
    POST_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings',
    PUT_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id',
    PATCH_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id',
    GET_AGENCYCOMPANYSETTINGS: '/api/agencies/:agencyId/company_settings',
    GET_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id',
    DELETE_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id'
};
export const partnerBasicProfiles = {
    POST_PARTNERBASICPROFILE: '/api/partner/:partnerId/profiles',
    PUT_PARTNERBASICPROFILE: '/api/partner/:partnerId/profiles/:_id',
    PATCH_PARTNERBASICPROFILE: '/api/partner/:partnerId/profiles/:_id',
    GET_PARTNERBASICPROFILES: '/api/partner/:partnerId/profiles',
    GET_PARTNERBASICPROFILE: '/api/partner/:partnerId/profiles/:_id',
    DELETE_PARTNERBASICPROFILE: '/api/partner/:partnerId/profiles/:_id'
};
export const agencyPartnerAccountProfiles = {
    POST_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles',
    PUT_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id',
    PATCH_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id',
    GET_AGENCYPARTNERACCOUNTPROFILES: '/api/agencies/:agencyId/partner_account_profiles',
    GET_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id',
    DELETE_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id'
};
export const agents = {
    GET_AGENT: '/api/agents/:id',
    PUT_AGENT: '/api/agents/:id',
    POST_AGENT: '/api/agents',
    PATCH_AGENT: '/api/agents/:id',
    DELETE_AGENT: '/api/agents/:id',
    GET_AGENTS: '/api/agents'
};
export const agentAccounts = {
    GET_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    PUT_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    POST_AGENTACCOUNT: '/api/agents/:agentId/accounts',
    PATCH_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    DELETE_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    GET_AGENTACCOUNTS: '/api/agents/:agentId/accounts'
};
export const agentAccountProfiles = {
    GET_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    PUT_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    POST_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles',
    PATCH_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    DELETE_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    GET_AGENTACCOUNTPROFILES: '/api/agent_accounts/:agentAccountId/profiles'
};
export const permissionGroups = {
    GET_PERMISSIONGROUP: '/api/permission_groups/:id',
    PUT_PERMISSIONGROUP: '/api/permission_groups/:id',
    POST_PERMISSIONGROUP: '/api/permission_groups',
    PATCH_PERMISSIONGROUP: '/api/permission_groups/:id',
    DELETE_PERMISSIONGROUP: '/api/permission_groups/:id',
    GET_PERMISSIONGROUPS: '/api/permission_groups'
};
export const permissionTables = {
    GET_PERMISSIONTABLE: '/api/permission_tables/:id',
    PUT_PERMISSIONTABLE: '/api/permission_tables/:id',
    POST_PERMISSIONTABLE: '/api/permission_tables',
    PATCH_PERMISSIONTABLE: '/api/permission_tables/:id',
    DELETE_PERMISSIONTABLE: '/api/permission_tables/:id',
    GET_PERMISSIONTABLES: '/api/permission_tables'
};
export const permissionGroupTables = {
    GET_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    PUT_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    POST_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables',
    PATCH_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    DELETE_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    GET_PERMISSIONGROUPTABLES: '/api/permission_groups/:permissionGroupId/tables'
};
export const roles = {
    GET_ROLE: '/api/roles/:id',
    PUT_ROLE: '/api/roles/:id',
    POST_ROLE: '/api/roles',
    PATCH_ROLE: '/api/roles/:id',
    DELETE_ROLE: '/api/roles/:id',
    GET_ROLES: '/api/roles'
};
export const rolePermissions = {
    GET_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    PUT_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    POST_ROLEPERMISSION: '/api/roles/:roleId/permissions',
    PATCH_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    DELETE_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    GET_ROLEPERMISSIONS: '/api/roles/:roleId/permissions'
};
export const agencies = {
    GET_AGENCY: '/api/agencies/:id',
    PUT_AGENCY: '/api/agencies/:id',
    POST_AGENCY: '/api/agencies',
    PATCH_AGENCY: '/api/agencies/:id',
    DELETE_AGENCY: '/api/agencies/:id',
    GET_AGENCIES: '/api/agencies'
};
export const agencyRoles = {
    GET_AGENCYROLE: '/api/agencies/:agencyId/roles/:roleId',
    PUT_AGENCYROLE: '/api/agencies/:agencyId/roles/:roleId',
    POST_AGENCYROLE: '/api/agencies/:agencyId/roles/:roleId',
    PATCH_AGENCYROLE: '/api/agencies/:agencyId/roles/:roleId',
    DELETE_AGENCYROLE: '/api/agencies/:agencyId/roles/:roleId',
    GET_AGENCYROLES: '/api/agencies/:agencyId/roles'
};
export const agentAccountAgencies = {
    GET_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    PUT_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    POST_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    PATCH_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    DELETE_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    GET_AGENTACCOUNTAGENCIES: '/api/agencies/:agencyId/agent_accounts'
};
export const agentAccountAgencyCounselingTimeSlots = {
    GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots',
    PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    DELETE_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESLOTS: '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots'
};
export const agentAccountRoles = {
    GET_AGENTACCOUNTROLE: '/api/agent_accounts/:agentAccountId/roles/:roleId',
    PUT_AGENTACCOUNTROLE: '/api/agent_accounts/:agentAccountId/roles/:roleId',
    POST_AGENTACCOUNTROLE: '/api/agent_accounts/:agentAccountId/roles/:roleId',
    PATCH_AGENTACCOUNTROLE: '/api/agent_accounts/:agentAccountId/roles/:roleId',
    DELETE_AGENTACCOUNTROLE: '/api/agent_accounts/:agentAccountId/roles/:roleId',
    GET_AGENTACCOUNTROLES: '/api/agent_accounts/:agentAccountId/roles'
};
export const agencyClients = {
    GET_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    PUT_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    POST_AGENCYCLIENT: '/api/agencies/:agencyId/clients',
    PATCH_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    DELETE_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    GET_AGENCYCLIENTS: '/api/agencies/:agencyId/clients'
};
export const agencyClientContacts = {
    GET_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    PUT_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    POST_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts',
    PATCH_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    DELETE_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    GET_AGENCYCLIENTCONTACTS: '/api/agency_clients/:agencyClientId/contacts'
};
export const agencyClientMemos = {
    GET_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    PUT_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    POST_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos',
    PATCH_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    DELETE_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    GET_AGENCYCLIENTMEMOS: '/api/agency_clients/:agencyClientId/memos'
};
export const agencyClientContactMemos = {
    GET_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    PUT_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    POST_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos',
    PATCH_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    DELETE_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    GET_AGENCYCLIENTCONTACTMEMOS: '/api/agency_client_contacts/:agencyClientContactId/memos'
};
export const agentAccountProfileSharings = {
    GET_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    PUT_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    POST_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings',
    PATCH_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    DELETE_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    GET_AGENTACCOUNTPROFILESHARINGS: '/api/agent_account_profiles/:agentAccountProfileId/sharings'
};
export const temporaryPartners = {
    GET_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    PUT_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    POST_TEMPORARYPARTNER: '/api/temporary_partners',
    PATCH_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    DELETE_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    GET_TEMPORARYPARTNERS: '/api/temporary_partners'
};
export const partners = {
    GET_PARTNER: '/api/partners/:id',
    PUT_PARTNER: '/api/partners/:id',
    POST_PARTNER: '/api/partners',
    PATCH_PARTNER: '/api/partners/:id',
    DELETE_PARTNER: '/api/partners/:id',
    GET_PARTNERS: '/api/partners'
};
export const partnerAccounts = {
    GET_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    PUT_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    POST_PARTNERACCOUNT: '/api/partners/:partnerId/accounts',
    PATCH_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    DELETE_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    GET_PARTNERACCOUNTS: '/api/partners/:partnerId/accounts'
};
export const partnerAccountRoles = {
    GET_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles/:roleId',
    PUT_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles/:roleId',
    POST_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles/:roleId',
    PATCH_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles/:roleId',
    DELETE_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles/:roleId',
    GET_PARTNERACCOUNTROLES: '/api/partner_accounts/:partnerAccountId/roles'
};
export const partnerAccountAgencies = {
    GET_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    PUT_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    POST_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    PATCH_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    DELETE_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    GET_PARTNERACCOUNTAGENCIES: '/api/agencies/:agencyId/partner_accounts'
};
export const partnerAccountAgencyAgentAccountAgencyMemos = {
    GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id',
    PUT_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id',
    POST_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos',
    PATCH_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id',
    DELETE_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos/:id',
    GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMOS:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agencies/:agentAccountAgencyId/memos'
};
export const educationalDegrees = {
    GET_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    PUT_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    POST_EDUCATIONALDEGREE: '/api/educational_degrees',
    PATCH_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    DELETE_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    GET_EDUCATIONALDEGREES: '/api/educational_degrees'
};
export const partnerAccountJobs = {
    GET_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    PUT_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    POST_PARTNERACCOUNTJOB: '/api/partner_account_jobs',
    PATCH_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    DELETE_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    GET_PARTNERACCOUNTJOBS: '/api/partner_account_jobs'
};
export const partnerAccountJobFavorites = {
    GET_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    PUT_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    POST_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites',
    PATCH_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    DELETE_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    GET_PARTNERACCOUNTJOBFAVORITES: '/api/partner_accounts/:partnerAccountId/job_favorites'
};
export const partnerAccountResumeAgencies = {
    GET_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    PUT_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    POST_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes',
    PATCH_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    DELETE_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    GET_PARTNERACCOUNTRESUMEAGENCIES: '/api/agencies/:agencyId/partner_account_resumes'
};
export const agentAccountAgencyPartnerAccountAgencyFavorites = {
    GET_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id',
    PUT_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id',
    POST_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites',
    PATCH_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id',
    DELETE_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites/:id',
    GET_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITES:
        '/api/agent_account_agencies/:agentAccountAgencyId/partner_account_agency_favorites'
};
export const meetingSchedules = {
    GET_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    PUT_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    POST_MEETINGSCHEDULE: '/api/meeting_schedules',
    PATCH_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    DELETE_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    GET_MEETINGSCHEDULES: '/api/meeting_schedules'
};
export const meetingScheduleCoordinations = {
    GET_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    PUT_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    POST_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations',
    PATCH_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    DELETE_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    GET_MEETINGSCHEDULECOORDINATIONS: '/api/meeting_schedules/:meetingScheduleId/coordinations'
};
export const partnerAccountAgencyCounselingMemos = {
    GET_PARTNERACCOUNTAGENCYCOUNSELINGMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id',
    PUT_PARTNERACCOUNTAGENCYCOUNSELINGMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id',
    POST_PARTNERACCOUNTAGENCYCOUNSELINGMEMO: '/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos',
    PATCH_PARTNERACCOUNTAGENCYCOUNSELINGMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id',
    DELETE_PARTNERACCOUNTAGENCYCOUNSELINGMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos/:id',
    GET_PARTNERACCOUNTAGENCYCOUNSELINGMEMOS: '/api/partner_account_agencies/:partnerAccountAgencyId/counseling_memos'
};
export const agencyHolidays = {
    GET_AGENCYHOLIDAY: '/api/agencies/:agencyId/holIdays/:id',
    PUT_AGENCYHOLIDAY: '/api/agencies/:agencyId/holIdays/:id',
    POST_AGENCYHOLIDAY: '/api/agencies/:agencyId/holIdays',
    PATCH_AGENCYHOLIDAY: '/api/agencies/:agencyId/holIdays/:id',
    DELETE_AGENCYHOLIDAY: '/api/agencies/:agencyId/holIdays/:id',
    GET_AGENCYHOLIDAYS: '/api/agencies/:agencyId/holIdays'
};
export const resources = {
    GET_RESOURCE: '/api/resources/:id',
    PUT_RESOURCE: '/api/resources/:id',
    POST_RESOURCE: '/api/resources',
    PATCH_RESOURCE: '/api/resources/:id',
    DELETE_RESOURCE: '/api/resources/:id',
    GET_RESOURCES: '/api/resources'
};
export const permissionGroupResources = {
    GET_PERMISSIONGROUPRESOURCE: '/api/permission_groups/:permissionGroupId/resources/:id',
    PUT_PERMISSIONGROUPRESOURCE: '/api/permission_groups/:permissionGroupId/resources/:id',
    POST_PERMISSIONGROUPRESOURCE: '/api/permission_groups/:permissionGroupId/resources',
    PATCH_PERMISSIONGROUPRESOURCE: '/api/permission_groups/:permissionGroupId/resources/:id',
    DELETE_PERMISSIONGROUPRESOURCE: '/api/permission_groups/:permissionGroupId/resources/:id',
    GET_PERMISSIONGROUPRESOURCES: '/api/permission_groups/:permissionGroupId/resources'
};
