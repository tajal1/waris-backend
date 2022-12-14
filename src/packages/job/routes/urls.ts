export const jobs = {
    POST_JOB: '/api/agencies/:agencyId/jobs',
    PUT_JOB: '/api/agencies/:agencyId/jobs/:_id',
    PATCH_JOB: '/api/agencies/:agencyId/jobs/:_id',
    GET_JOBS: '/api/agencies/:agencyId/jobs',
    GET_JOB: '/api/agencies/:agencyId/jobs/:_id',
    DELETE_JOB: '/api/agencies/:agencyId/jobs/:_id'
};
export const jobSalesAgents = {
    POST_JOBSALESAGENT: '/api/jobs/:jobId/sales_agents',
    PUT_JOBSALESAGENT: '/api/jobs/:jobId/sales_agents/:id',
    PATCH_JOBSALESAGENT: '/api/jobs/:jobId/sales_agents/:id',
    GET_JOBSALESAGENTS: '/api/jobs/:jobId/sales_agents',
    GET_JOBSALESAGENT: '/api/jobs/:jobId/sales_agents/:id',
    DELETE_JOBSALESAGENT: '/api/jobs/:jobId/sales_agents/:id'
};
export const contracts = {
    POST_CONTRACT: '/api/contracts',
    PUT_CONTRACT: '/api/contracts/:id',
    PATCH_CONTRACT: '/api/contracts/:id',
    GET_CONTRACTS: '/api/contracts',
    GET_CONTRACT: '/api/contracts/:id',
    DELETE_CONTRACT: '/api/contracts/:id'
};
export const agencyJobProgressStages = {
    POST_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages',
    PUT_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    PATCH_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    GET_AGENCYJOBPROGRESSSTAGES: '/api/agency_job_progress_stages',
    GET_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    DELETE_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id'
};
export const agencyJobActionSettings = {
    POST_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings',
    PUT_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    PATCH_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    GET_AGENCYJOBACTIONSETTINGS: '/api/agency_job_action_settings',
    GET_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    DELETE_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id'
};
export const agencyJobProgressStageStates = {
    POST_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states',
    PUT_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    PATCH_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    GET_AGENCYJOBPROGRESSSTAGESTATES: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states',
    GET_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    DELETE_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id'
};
export const jobProgresses = {
    POST_JOBPROGRESS: '/api/jobs/:jobId/progresses',
    PUT_JOBPROGRESS: '/api/jobs/:jobId/progresses/:id',
    PATCH_JOBPROGRESS: '/api/jobs/:jobId/progresses/:id',
    GET_JOBPROGRESSES: '/api/jobs/:jobId/progresses',
    GET_JOBPROGRESS: '/api/jobs/:jobId/progresses/:id',
    DELETE_JOBPROGRESS: '/api/jobs/:jobId/progresses/:id'
};
export const jobProgressEvalutions = {
    POST_JOBPROGRESSEVALUTION: '/api/JobProgress/:JobProgressId/evalutions',
    GET_JOBPROGRESSEVALUTIONS: '/api/JobProgress/:JobProgressId/evalutions',
    PUT_JOBPROGRESSEVALUTION: '/api/JobProgress/:JobProgressId/evalutions/:id',
    PATCH_JOBPROGRESSEVALUTION: '/api/JobProgress/:JobProgressId/evalutions/:id',
    GET_JOBPROGRESSEVALUTION: '/api/JobProgress/:JobProgressId/evalutions/:id',
    DELETE_JOBPROGRESSEVALUTION: '/api/JobProgress/:JobProgressId/evalutions/:id'
};
export const jobProgressFlows = {
    POST_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows',
    PUT_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    PATCH_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    GET_JOBPROGRESSFLOWS: '/api/job_progresses/:jobProgressId/flows',
    GET_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    DELETE_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id'
};
export const agencyJobActionSettingActionTransitions = {
    POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions',
    PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    GET_AGENCYJOBACTIONSETTINGACTIONTRANSITIONS:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions',
    GET_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    DELETE_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id'
};
export const jobActionSettingPermissionAgencyRoles = {
    POST_JOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/job_action_settings/:agencyJobActionSettingId/permission_agency_roles',
    PUT_JOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    PATCH_JOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    GET_JOBACTIONSETTINGPERMISSIONAGENCYROLES:
        '/api/job_action_settings/:agencyJobActionSettingId/permission_agency_roles',
    GET_JOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    DELETE_JOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id'
};
export const agencyJobActionSettingGroups = {
    POST_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups',
    PUT_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    PATCH_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    GET_AGENCYJOBACTIONSETTINGGROUPS: '/api/agency_job_action_setting_groups',
    GET_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    DELETE_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id'
};
