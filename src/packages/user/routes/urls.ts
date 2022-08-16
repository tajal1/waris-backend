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
export const partnerAccountProfiles = {
    POST_PARTNERACCOUNTPROFILE: '/api/partner_accounts/:partnerAccountId/profiles',
    PUT_PARTNERACCOUNTPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:id',
    PATCH_PARTNERACCOUNTPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:id',
    GET_PARTNERACCOUNTPROFILES: '/api/partner_accounts/:partnerAccountId/profiles',
    GET_PARTNERACCOUNTPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:id',
    DELETE_PARTNERACCOUNTPROFILE: '/api/partner_accounts/:partnerAccountId/profiles/:id'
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
