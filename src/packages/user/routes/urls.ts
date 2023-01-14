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
export const partners = {
    POST_PARTNER: '/api/partners',
    PUT_PARTNER: '/api/partners/:id',
    PATCH_PARTNER: '/api/partners/:id',
    GET_PARTNERS: '/api/partners',
    GET_PARTNER: '/api/partners/:id',
    DELETE_PARTNER: '/api/partners/:id'
};
export const partnerAccounts = {
    POST_PARTNERACCOUNT: '/api/partners/:partnerId/accounts',
    PUT_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    PATCH_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    GET_PARTNERACCOUNTS: '/api/partners/:partnerId/accounts',
    GET_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id',
    DELETE_PARTNERACCOUNT: '/api/partners/:partnerId/accounts/:id'
};
export const agencies = {
    POST_AGENCY: '/api/agencies',
    PUT_AGENCY: '/api/agencies/:id',
    PATCH_AGENCY: '/api/agencies/:id',
    GET_AGENCIES: '/api/agencies',
    GET_AGENCY: '/api/agencies/:id',
    DELETE_AGENCY: '/api/agencies/:id'
};
export const partnerAccountAgencies = {
    POST_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts',
    PUT_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    PATCH_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    GET_PARTNERACCOUNTAGENCIES: '/api/agencies/:agencyId/partner_accounts',
    GET_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId',
    DELETE_PARTNERACCOUNTAGENCY: '/api/agencies/:agencyId/partner_accounts/:partnerAccountId'
};
export const agents = {
    POST_AGENT: '/api/agents',
    PUT_AGENT: '/api/agents/:id',
    PATCH_AGENT: '/api/agents/:id',
    GET_AGENTS: '/api/agents',
    GET_AGENT: '/api/agents/:id',
    DELETE_AGENT: '/api/agents/:id'
};
export const agentAccounts = {
    POST_AGENTACCOUNT: '/api/agents/:agentId/accounts',
    PUT_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    PATCH_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    GET_AGENTACCOUNTS: '/api/agents/:agentId/accounts',
    GET_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id',
    DELETE_AGENTACCOUNT: '/api/agents/:agentId/accounts/:id'
};
export const agentAccountAgencies = {
    POST_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts',
    PUT_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    PATCH_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    GET_AGENTACCOUNTAGENCIES: '/api/agencies/:agencyId/agent_accounts',
    GET_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId',
    DELETE_AGENTACCOUNTAGENCY: '/api/agencies/:agencyId/agent_accounts/:agentAccountId'
};
export const agentAccountProfiles = {
    POST_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles',
    PUT_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    PATCH_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    GET_AGENTACCOUNTPROFILES: '/api/agent_accounts/:agentAccountId/profiles',
    GET_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id',
    DELETE_AGENTACCOUNTPROFILE: '/api/agent_accounts/:agentAccountId/profiles/:id'
};
export const agencyClients = {
    POST_AGENCYCLIENT: '/api/agencies/:agencyId/clients',
    PUT_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    PATCH_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    GET_AGENCYCLIENTS: '/api/agencies/:agencyId/clients',
    GET_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id',
    DELETE_AGENCYCLIENT: '/api/agencies/:agencyId/clients/:id'
};
export const agencyClientContacts = {
    POST_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts',
    PUT_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    PATCH_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    GET_AGENCYCLIENTCONTACTS: '/api/agency_clients/:agencyClientId/contacts',
    GET_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id',
    DELETE_AGENCYCLIENTCONTACT: '/api/agency_clients/:agencyClientId/contacts/:id'
};
export const educationalDegrees = {
    POST_EDUCATIONALDEGREE: '/api/educational_degrees',
    PUT_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    PATCH_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    GET_EDUCATIONALDEGREES: '/api/educational_degrees',
    GET_EDUCATIONALDEGREE: '/api/educational_degrees/:id',
    DELETE_EDUCATIONALDEGREE: '/api/educational_degrees/:id'
};
export const partnerAccountJobRecommendations = {
    POST_PARTNERACCOUNTJOBRECOMMENDATION: '/api/partner_accounts/:partnerAccountId/job_recommendations',
    PUT_PARTNERACCOUNTJOBRECOMMENDATION: '/api/partner_accounts/:partnerAccountId/job_recommendations/:id',
    PATCH_PARTNERACCOUNTJOBRECOMMENDATION: '/api/partner_accounts/:partnerAccountId/job_recommendations/:id',
    GET_PARTNERACCOUNTJOBRECOMMENDATIONS: '/api/partner_accounts/:partnerAccountId/job_recommendations',
    GET_PARTNERACCOUNTJOBRECOMMENDATION: '/api/partner_accounts/:partnerAccountId/job_recommendations/:id',
    DELETE_PARTNERACCOUNTJOBRECOMMENDATION: '/api/partner_accounts/:partnerAccountId/job_recommendations/:id'
};
export const partnerAccountJobFavorites = {
    POST_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites',
    PUT_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    PATCH_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    GET_PARTNERACCOUNTJOBFAVORITES: '/api/partner_accounts/:partnerAccountId/job_favorites',
    GET_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id',
    DELETE_PARTNERACCOUNTJOBFAVORITE: '/api/partner_accounts/:partnerAccountId/job_favorites/:id'
};
export const partnerAccountResumeAgencies = {
    POST_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes',
    PUT_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    PATCH_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    GET_PARTNERACCOUNTRESUMEAGENCIES: '/api/agencies/:agencyId/partner_account_resumes',
    GET_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id',
    DELETE_PARTNERACCOUNTRESUMEAGENCY: '/api/agencies/:agencyId/partner_account_resumes/:id'
};
export const temporaryPartners = {
    POST_TEMPORARYPARTNER: '/api/temporary_partners',
    PUT_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    PATCH_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    GET_TEMPORARYPARTNERS: '/api/temporary_partners',
    GET_TEMPORARYPARTNER: '/api/temporary_partners/:id',
    DELETE_TEMPORARYPARTNER: '/api/temporary_partners/:id'
};
export const permissionGroups = {
    POST_PERMISSIONGROUP: '/api/permission_groups',
    PUT_PERMISSIONGROUP: '/api/permission_groups/:id',
    PATCH_PERMISSIONGROUP: '/api/permission_groups/:id',
    GET_PERMISSIONGROUPS: '/api/permission_groups',
    GET_PERMISSIONGROUP: '/api/permission_groups/:id',
    DELETE_PERMISSIONGROUP: '/api/permission_groups/:id'
};
export const roles = {
    POST_ROLE: '/api/roles',
    PUT_ROLE: '/api/roles/:id',
    PATCH_ROLE: '/api/roles/:id',
    GET_ROLES: '/api/roles',
    GET_ROLE: '/api/roles/:id',
    DELETE_ROLE: '/api/roles/:id'
};
export const partnerAccountRoles = {
    POST_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles',
    PUT_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles',
    PATCH_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles',
    GET_PARTNERACCOUNTROLES: '/api/partner_accounts/:partnerAccountId/roles',
    GET_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles',
    DELETE_PARTNERACCOUNTROLE: '/api/partner_accounts/:partnerAccountId/roles'
};
export const permissionTables = {
    POST_PERMISSIONTABLE: '/api/permission_tables',
    PUT_PERMISSIONTABLE: '/api/permission_tables/:id',
    PATCH_PERMISSIONTABLE: '/api/permission_tables/:id',
    GET_PERMISSIONTABLES: '/api/permission_tables',
    GET_PERMISSIONTABLE: '/api/permission_tables/:id',
    DELETE_PERMISSIONTABLE: '/api/permission_tables/:id'
};
export const permissionGroupTables = {
    POST_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables',
    PUT_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    PATCH_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    GET_PERMISSIONGROUPTABLES: '/api/permission_groups/:permissionGroupId/tables',
    GET_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id',
    DELETE_PERMISSIONGROUPTABLE: '/api/permission_groups/:permissionGroupId/tables/:id'
};
export const rolePermissions = {
    POST_ROLEPERMISSION: '/api/roles/:roleId/permissions',
    PUT_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    PATCH_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    GET_ROLEPERMISSIONS: '/api/roles/:roleId/permissions',
    GET_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id',
    DELETE_ROLEPERMISSION: '/api/roles/:roleId/permissions/:id'
};
export const partnerAccountAgencyAgentAccountAgencyMemos = {
    POST_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agency_memos',
    PUT_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agency_memos/:id',
    PATCH_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agency_memos/:id',
    GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMOS:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agency_memos',
    GET_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agency_memos/:id',
    DELETE_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO:
        '/api/partner_account_agencies/:partnerAccountAgencyId/agent_account_agency_memos/:id'
};
export const agencyRolePermissions = {
    POST_AGENCYROLEPERMISSION: '/api/agencies/:agencyId/role_permissions',
    PUT_AGENCYROLEPERMISSION: '/api/agencies/:agencyId/role_permissions/:id',
    PATCH_AGENCYROLEPERMISSION: '/api/agencies/:agencyId/role_permissions/:id',
    GET_AGENCYROLEPERMISSIONS: '/api/agencies/:agencyId/role_permissions',
    GET_AGENCYROLEPERMISSION: '/api/agencies/:agencyId/role_permissions/:id',
    DELETE_AGENCYROLEPERMISSION: '/api/agencies/:agencyId/role_permissions/:id'
};
export const agentAccountAgencyRolePermissions = {
    POST_AGENTACCOUNTAGENCYROLEPERMISSION:
        '/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:agencyRolePermissionId',
    PUT_AGENTACCOUNTAGENCYROLEPERMISSION:
        '/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:agencyRolePermissionId',
    PATCH_AGENTACCOUNTAGENCYROLEPERMISSION:
        '/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:agencyRolePermissionId',
    GET_AGENTACCOUNTAGENCYROLEPERMISSIONS: '/api/agent_account_agencies/:agentAccountAgencyId/role_permissions',
    GET_AGENTACCOUNTAGENCYROLEPERMISSION:
        '/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:agencyRolePermissionId',
    DELETE_AGENTACCOUNTAGENCYROLEPERMISSION:
        '/api/agent_account_agencies/:agentAccountAgencyId/role_permissions/:agencyRolePermissionId'
};
export const agencyClientMemos = {
    POST_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos',
    PUT_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    PATCH_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    GET_AGENCYCLIENTMEMOS: '/api/agency_clients/:agencyClientId/memos',
    GET_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id',
    DELETE_AGENCYCLIENTMEMO: '/api/agency_clients/:agencyClientId/memos/:id'
};
export const agentAccountProfileSharings = {
    POST_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings',
    PUT_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    PATCH_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    GET_AGENTACCOUNTPROFILESHARINGS: '/api/agent_account_profiles/:agentAccountProfileId/sharings',
    GET_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id',
    DELETE_AGENTACCOUNTPROFILESHARING: '/api/agent_account_profiles/:agentAccountProfileId/sharings/:id'
};
export const agencyClientContactMemos = {
    POST_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos',
    PUT_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    PATCH_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    GET_AGENCYCLIENTCONTACTMEMOS: '/api/agency_client_contacts/:agencyClientContactId/memos',
    GET_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id',
    DELETE_AGENCYCLIENTCONTACTMEMO: '/api/agency_client_contacts/:agencyClientContactId/memos/:id'
};
export const agencyCompanySettings = {
    POST_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings',
    PUT_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id',
    PATCH_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id',
    GET_AGENCYCOMPANYSETTINGS: '/api/agencies/:agencyId/company_settings',
    GET_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id',
    DELETE_AGENCYCOMPANYSETTING: '/api/agencies/:agencyId/company_settings/:_id'
};
export const agentAccountAgencyCounselingTimesSlots = {
    POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots',
    PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOTS:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots',
    GET_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id',
    DELETE_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT:
        '/api/agent_account_agencies/:agentAccountAgencyId/counseling_time_slots/:id'
};
export const meetingSchedules = {
    POST_MEETINGSCHEDULE: '/api/meeting_schedules',
    PUT_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    PATCH_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    GET_MEETINGSCHEDULES: '/api/meeting_schedules',
    GET_MEETINGSCHEDULE: '/api/meeting_schedules/:id',
    DELETE_MEETINGSCHEDULE: '/api/meeting_schedules/:id'
};
export const meetingScheduleCoordinations = {
    POST_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations',
    PUT_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    PATCH_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    GET_MEETINGSCHEDULECOORDINATIONS: '/api/meeting_schedules/:meetingScheduleId/coordinations',
    GET_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id',
    DELETE_MEETINGSCHEDULECOORDINATION: '/api/meeting_schedules/:meetingScheduleId/coordinations/:id'
};

export const agentAccountAgencyPartnerAccountAgencyFavorites = {
    POST_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agency/:agentAccountAgencyId/partner_account_agency/:partnerAccountAgencyId/favorites',
    PUT_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agency/:agentAccountAgencyId/partner_account_agency/:partnerAccountAgencyId/favorites/:id',
    PATCH_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agency/:agentAccountAgencyId/partner_account_agency/:partnerAccountAgencyId/favorites/:id',
    GET_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITES:
        '/api/agent_account_agency/:agentAccountAgencyId/partner_account_agency/:partnerAccountAgencyId/favorites',
    GET_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agency/:agentAccountAgencyId/partner_account_agency/:partnerAccountAgencyId/favorites/:id',
    DELETE_AGENTACCOUNTAGENCYPARTNERACCOUNTAGENCYFAVORITE:
        '/api/agent_account_agency/:agentAccountAgencyId/partner_account_agency/:partnerAccountAgencyId/favorites/:id'
};

export const partnerAccountBasicProfiles = {
    POST_PARTNERACCOUNTBASICPROFILE: '/api/partner_accounts/:partnerAccountId/profiles',
    PUT_PARTNERACCOUNTBASICPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:_id',
    PATCH_PARTNERACCOUNTBASICPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:_id',
    GET_PARTNERACCOUNTBASICPROFILES: '/api/partner_accounts/:partnerAccountId/profiles',
    GET_PARTNERACCOUNTBASICPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:_id',
    DELETE_PARTNERACCOUNTBASICPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:_id'
};

export const agencyPartnerAccountProfiles = {
    POST_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles',
    PUT_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id',
    PATCH_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id',
    GET_AGENCYPARTNERACCOUNTPROFILES: '/api/agencies/:agencyId/partner_account_profiles',
    GET_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id',
    DELETE_AGENCYPARTNERACCOUNTPROFILE: '/api/agencies/:agencyId/partner_account_profiles/:_id'
};
export const partnerAccountJobs = {
    GET_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    PUT_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    POST_PARTNERACCOUNTJOB: '/api/partner_account_jobs',
    PATCH_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    DELETE_PARTNERACCOUNTJOB: '/api/partner_account_jobs/:id',
    GET_PARTNERACCOUNTJOBS: '/api/partner_account_jobs'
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
