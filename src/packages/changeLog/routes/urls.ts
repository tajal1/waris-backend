export const agencyChangeLogs = {
    POST_AGENCYCHANGELOG: '/api/agency_change_logs',
    PUT_AGENCYCHANGELOG: '/api/agency_change_logs/:id',
    PATCH_AGENCYCHANGELOG: '/api/agency_change_logs/:id',
    GET_AGENCYCHANGELOGS: '/api/agency_change_logs',
    GET_AGENCYCHANGELOG: '/api/agency_change_logs/:id',
    DELETE_AGENCYCHANGELOG: '/api/agency_change_logs/:id'
};
export const changeLogDetails = {
    POST_CHANGELOGDETAIL: '/api/agency_change_logs/:agencyChangeLogId/details',
    PUT_CHANGELOGDETAIL: '/api/agency_change_logs/:agencyChangeLogId/details/:id',
    PATCH_CHANGELOGDETAIL: '/api/agency_change_logs/:agencyChangeLogId/details/:id',
    GET_CHANGELOGDETAILS: '/api/agency_change_logs/:agencyChangeLogId/details',
    GET_CHANGELOGDETAIL: '/api/agency_change_logs/:agencyChangeLogId/details/:id',
    DELETE_CHANGELOGDETAIL: '/api/agency_change_logs/:agencyChangeLogId/details/:id'
};
export const changeLogAttributes = {
    POST_CHANGELOGATTRIBUTE: '/api/change_log_details/:changeLogDetailId/attributes',
    PUT_CHANGELOGATTRIBUTE: '/api/change_log_details/:changeLogDetailId/attributes/:id',
    PATCH_CHANGELOGATTRIBUTE: '/api/change_log_details/:changeLogDetailId/attributes/:id',
    GET_CHANGELOGATTRIBUTES: '/api/change_log_details/:changeLogDetailId/attributes',
    GET_CHANGELOGATTRIBUTE: '/api/change_log_details/:changeLogDetailId/attributes/:id',
    DELETE_CHANGELOGATTRIBUTE: '/api/change_log_details/:changeLogDetailId/attributes/:id'
};
