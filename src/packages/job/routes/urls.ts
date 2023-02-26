export const jobSalesAgents = {
    GET_JOBSALESAGENT: '/api/job_sales_agents/:id',
    PUT_JOBSALESAGENT: '/api/job_sales_agents/:id',
    POST_JOBSALESAGENT: '/api/job_sales_agents',
    PATCH_JOBSALESAGENT: '/api/job_sales_agents/:id',
    DELETE_JOBSALESAGENT: '/api/job_sales_agents/:id',
    GET_JOBSALESAGENTS: '/api/job_sales_agents'
};
export const agencyJobActionSettingGroups = {
    GET_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    PUT_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    POST_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups',
    PATCH_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    DELETE_AGENCYJOBACTIONSETTINGGROUP: '/api/agency_job_action_setting_groups/:id',
    GET_AGENCYJOBACTIONSETTINGGROUPS: '/api/agency_job_action_setting_groups'
};
export const agencyJobProgressStages = {
    GET_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    PUT_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    POST_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages',
    PATCH_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    DELETE_AGENCYJOBPROGRESSSTAGE: '/api/agency_job_progress_stages/:id',
    GET_AGENCYJOBPROGRESSSTAGES: '/api/agency_job_progress_stages'
};
export const agencyJobProgressStageStates = {
    GET_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    PUT_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    POST_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states',
    PATCH_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    DELETE_AGENCYJOBPROGRESSSTAGESTATE: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states/:id',
    GET_AGENCYJOBPROGRESSSTAGESTATES: '/api/agency_job_progress_stages/:agencyJobProgressStageId/states'
};
export const agencyJobActionSettings = {
    GET_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    PUT_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    POST_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings',
    PATCH_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    DELETE_AGENCYJOBACTIONSETTING: '/api/agency_job_action_settings/:id',
    GET_AGENCYJOBACTIONSETTINGS: '/api/agency_job_action_settings'
};
export const agencyJobActionSettingActionTransitions = {
    GET_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions',
    PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    DELETE_AGENCYJOBACTIONSETTINGACTIONTRANSITION:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions/:id',
    GET_AGENCYJOBACTIONSETTINGACTIONTRANSITIONS:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/action_transitions'
};
export const agencyJobActionSettingPermissionAgencyRoles = {
    GET_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    PUT_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    POST_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles',
    PATCH_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    DELETE_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLE:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles/:id',
    GET_AGENCYJOBACTIONSETTINGPERMISSIONAGENCYROLES:
        '/api/agency_job_action_settings/:agencyJobActionSettingId/permission_agency_roles'
};
export const jobProgresses = {
    GET_JOBPROGRESS: '/api/job_progresses/:id',
    PUT_JOBPROGRESS: '/api/job_progresses/:id',
    POST_JOBPROGRESS: '/api/job_progresses',
    PATCH_JOBPROGRESS: '/api/job_progresses/:id',
    DELETE_JOBPROGRESS: '/api/job_progresses/:id',
    GET_JOBPROGRESSES: '/api/job_progresses'
};
export const jobProgressFlows = {
    GET_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    PUT_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    POST_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows',
    PATCH_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    DELETE_JOBPROGRESSFLOW: '/api/job_progresses/:jobProgressId/flows/:id',
    GET_JOBPROGRESSFLOWS: '/api/job_progresses/:jobProgressId/flows'
};
export const contracts = {
    GET_CONTRACT: '/api/job_progresses/:jobProgressId/contracts/:id',
    PUT_CONTRACT: '/api/job_progresses/:jobProgressId/contracts/:id',
    POST_CONTRACT: '/api/job_progresses/:jobProgressId/contracts',
    PATCH_CONTRACT: '/api/job_progresses/:jobProgressId/contracts/:id',
    DELETE_CONTRACT: '/api/job_progresses/:jobProgressId/contracts/:id',
    GET_CONTRACTS: '/api/job_progresses/:jobProgressId/contracts'
};
export const jobProgressEvaluations = {
    GET_JOBPROGRESSEVALUATION: '/api/job_progresses/:jobProgressId/evaluations/:id',
    PUT_JOBPROGRESSEVALUATION: '/api/job_progresses/:jobProgressId/evaluations/:id',
    POST_JOBPROGRESSEVALUATION: '/api/job_progresses/:jobProgressId/evaluations',
    PATCH_JOBPROGRESSEVALUATION: '/api/job_progresses/:jobProgressId/evaluations/:id',
    DELETE_JOBPROGRESSEVALUATION: '/api/job_progresses/:jobProgressId/evaluations/:id',
    GET_JOBPROGRESSEVALUATIONS: '/api/job_progresses/:jobProgressId/evaluations'
};
export const jobProgressMemos = {
    GET_JOBPROGRESSMEMO: '/api/job_progresses/:jobProgressId/memos/:id',
    PUT_JOBPROGRESSMEMO: '/api/job_progresses/:jobProgressId/memos/:id',
    POST_JOBPROGRESSMEMO: '/api/job_progresses/:jobProgressId/memos',
    PATCH_JOBPROGRESSMEMO: '/api/job_progresses/:jobProgressId/memos/:id',
    DELETE_JOBPROGRESSMEMO: '/api/job_progresses/:jobProgressId/memos/:id',
    GET_JOBPROGRESSMEMOS: '/api/job_progresses/:jobProgressId/memos'
};
export const jobs = {
    POST_JOB: '/api/agencies/:agencyId/jobs',
    PUT_JOB: '/api/agencies/:agencyId/jobs/:_id',
    PATCH_JOB: '/api/agencies/:agencyId/jobs/:_id',
    GET_JOBS: '/api/agencies/:agencyId/jobs',
    GET_JOB: '/api/agencies/:agencyId/jobs/:_id',
    DELETE_JOB: '/api/agencies/:agencyId/jobs/:_id'
};
export const contractMemos = {
    GET_CONTRACTMEMO: '/api/contracts/:contractId/memos/:id',
    PUT_CONTRACTMEMO: '/api/contracts/:contractId/memos/:id',
    POST_CONTRACTMEMO: '/api/contracts/:contractId/memos',
    PATCH_CONTRACTMEMO: '/api/contracts/:contractId/memos/:id',
    DELETE_CONTRACTMEMO: '/api/contracts/:contractId/memos/:id',
    GET_CONTRACTMEMOS: '/api/contracts/:contractId/memos'
};
export const operationReports = {
    GET_OPERATIONREPORT: '/api/operation_reports/:id',
    PUT_OPERATIONREPORT: '/api/operation_reports/:id',
    POST_OPERATIONREPORT: '/api/operation_reports',
    PATCH_OPERATIONREPORT: '/api/operation_reports/:id',
    DELETE_OPERATIONREPORT: '/api/operation_reports/:id',
    GET_OPERATIONREPORTS: '/api/operation_reports'
};
export const partnerContractIntentions = {
    GET_PARTNERCONTRACTINTENTION: '/api/partner_contract_intentions/:id',
    PUT_PARTNERCONTRACTINTENTION: '/api/partner_contract_intentions/:id',
    POST_PARTNERCONTRACTINTENTION: '/api/partner_contract_intentions',
    PATCH_PARTNERCONTRACTINTENTION: '/api/partner_contract_intentions/:id',
    DELETE_PARTNERCONTRACTINTENTION: '/api/partner_contract_intentions/:id',
    GET_PARTNERCONTRACTINTENTIONS: '/api/partner_contract_intentions'
};
