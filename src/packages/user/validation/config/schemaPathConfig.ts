import { auth } from '../../routes/urls';
import { partners } from '../../routes/urls';
import { partnerAccounts } from '../../routes/urls';
import { agencies } from '../../routes/urls';
import { partnerAccountAgencies } from '../../routes/urls';
import { partnerAccountProfiles } from '../../routes/urls';
import { agents } from '../../routes/urls';
import { agentAccounts } from '../../routes/urls';
import { agentAccountAgencies } from '../../routes/urls';
import { agentAccountProfiles } from '../../routes/urls';
import { agencyClients } from '../../routes/urls';
import { agencyClientContacts } from '../../routes/urls';
//import-urls

import { postPartnerValidator } from '../schemas/partner/postPartner';
import { putPartnerValidator } from '../schemas/partner/putPartner';
import { patchPartnerValidator } from '../schemas/partner/patchPartner';
import { postPartnerAccountValidator } from '../schemas/partnerAccount/postPartnerAccount';
import { putPartnerAccountValidator } from '../schemas/partnerAccount/putPartnerAccount';
import { patchPartnerAccountValidator } from '../schemas/partnerAccount/patchPartnerAccount';
import { postAgencyValidator } from '../schemas/agency/postAgency';
import { putAgencyValidator } from '../schemas/agency/putAgency';
import { patchAgencyValidator } from '../schemas/agency/patchAgency';
import { postPartnerAccountAgencyValidator } from '../schemas/partnerAccountAgency/postPartnerAccountAgency';
import { putPartnerAccountAgencyValidator } from '../schemas/partnerAccountAgency/putPartnerAccountAgency';
import { patchPartnerAccountAgencyValidator } from '../schemas/partnerAccountAgency/patchPartnerAccountAgency';
import { postPartnerAccountProfileValidator } from '../schemas/partnerAccountProfile/postPartnerAccountProfile';
import { putPartnerAccountProfileValidator } from '../schemas/partnerAccountProfile/putPartnerAccountProfile';
import { patchPartnerAccountProfileValidator } from '../schemas/partnerAccountProfile/patchPartnerAccountProfile';
import { postAgentValidator } from '../schemas/agent/postAgent';
import { putAgentValidator } from '../schemas/agent/putAgent';
import { patchAgentValidator } from '../schemas/agent/patchAgent';
import { postAgentAccountValidator } from '../schemas/agentAccount/postAgentAccount';
import { putAgentAccountValidator } from '../schemas/agentAccount/putAgentAccount';
import { patchAgentAccountValidator } from '../schemas/agentAccount/patchAgentAccount';
import { postAgentAccountAgencyValidator } from '../schemas/agentAccountAgency/postAgentAccountAgency';
import { putAgentAccountAgencyValidator } from '../schemas/agentAccountAgency/putAgentAccountAgency';
import { patchAgentAccountAgencyValidator } from '../schemas/agentAccountAgency/patchAgentAccountAgency';
import { postAgentAccountProfileValidator } from '../schemas/agentAccountProfile/postAgentAccountProfile';
import { putAgentAccountProfileValidator } from '../schemas/agentAccountProfile/putAgentAccountProfile';
import { patchAgentAccountProfileValidator } from '../schemas/agentAccountProfile/patchAgentAccountProfile';
import { postAgencyClientValidator } from '../schemas/agencyClient/postAgencyClient';
import { putAgencyClientValidator } from '../schemas/agencyClient/putAgencyClient';
import { patchAgencyClientValidator } from '../schemas/agencyClient/patchAgencyClient';
import { postAgencyClientContactValidator } from '../schemas/agencyClientContact/postAgencyClientContact';
import { putAgencyClientContactValidator } from '../schemas/agencyClientContact/putAgencyClientContact';
import { patchAgencyClientContactValidator } from '../schemas/agencyClientContact/patchAgencyClientContact';
import { postPartnerLoginValidator } from '../schemas/auth/postPartnerLogin';
import { postAgentLoginValidator } from '../schemas/auth/postAgentLogin';
//import-schema

export const schemaConfig = {
    [`POST_${auth.PARTNER_LOGIN}`]: postPartnerLoginValidator,
    [`POST_${auth.AGENCY_LOGIN}`]: postAgentLoginValidator,

    [`POST_${partners.POST_PARTNER}`]: postPartnerValidator,
    [`PUT_${partners.PUT_PARTNER}`]: putPartnerValidator,
    [`PATCH_${partners.PATCH_PARTNER}`]: patchPartnerValidator,
    [`POST_${partnerAccounts.POST_PARTNERACCOUNT}`]: postPartnerAccountValidator,
    [`PUT_${partnerAccounts.PUT_PARTNERACCOUNT}`]: putPartnerAccountValidator,
    [`PATCH_${partnerAccounts.PATCH_PARTNERACCOUNT}`]: patchPartnerAccountValidator,
    [`POST_${agencies.POST_AGENCY}`]: postAgencyValidator,
    [`PUT_${agencies.PUT_AGENCY}`]: putAgencyValidator,
    [`PATCH_${agencies.PATCH_AGENCY}`]: patchAgencyValidator,
    [`POST_${partnerAccountAgencies.POST_PARTNERACCOUNTAGENCY}`]: postPartnerAccountAgencyValidator,
    [`PUT_${partnerAccountAgencies.PUT_PARTNERACCOUNTAGENCY}`]: putPartnerAccountAgencyValidator,
    [`PATCH_${partnerAccountAgencies.PATCH_PARTNERACCOUNTAGENCY}`]: patchPartnerAccountAgencyValidator,
    [`POST_${partnerAccountProfiles.POST_PARTNERACCOUNTPROFILE}`]: postPartnerAccountProfileValidator,
    [`PUT_${partnerAccountProfiles.PUT_PARTNERACCOUNTPROFILE}`]: putPartnerAccountProfileValidator,
    [`PATCH_${partnerAccountProfiles.PATCH_PARTNERACCOUNTPROFILE}`]: patchPartnerAccountProfileValidator,
    [`POST_${agents.POST_AGENT}`]: postAgentValidator,
    [`PUT_${agents.PUT_AGENT}`]: putAgentValidator,
    [`PATCH_${agents.PATCH_AGENT}`]: patchAgentValidator,
    [`POST_${agentAccounts.POST_AGENTACCOUNT}`]: postAgentAccountValidator,
    [`PUT_${agentAccounts.PUT_AGENTACCOUNT}`]: putAgentAccountValidator,
    [`PATCH_${agentAccounts.PATCH_AGENTACCOUNT}`]: patchAgentAccountValidator,
    [`POST_${agentAccountAgencies.POST_AGENTACCOUNTAGENCY}`]: postAgentAccountAgencyValidator,
    [`PUT_${agentAccountAgencies.PUT_AGENTACCOUNTAGENCY}`]: putAgentAccountAgencyValidator,
    [`PATCH_${agentAccountAgencies.PATCH_AGENTACCOUNTAGENCY}`]: patchAgentAccountAgencyValidator,
    [`POST_${agentAccountProfiles.POST_AGENTACCOUNTPROFILE}`]: postAgentAccountProfileValidator,
    [`PUT_${agentAccountProfiles.PUT_AGENTACCOUNTPROFILE}`]: putAgentAccountProfileValidator,
    [`PATCH_${agentAccountProfiles.PATCH_AGENTACCOUNTPROFILE}`]: patchAgentAccountProfileValidator,
    [`POST_${agencyClients.POST_AGENCYCLIENT}`]: postAgencyClientValidator,
    [`PUT_${agencyClients.PUT_AGENCYCLIENT}`]: putAgencyClientValidator,
    [`PATCH_${agencyClients.PATCH_AGENCYCLIENT}`]: patchAgencyClientValidator,
    [`POST_${agencyClientContacts.POST_AGENCYCLIENTCONTACT}`]: postAgencyClientContactValidator,
    [`PUT_${agencyClientContacts.PUT_AGENCYCLIENTCONTACT}`]: putAgencyClientContactValidator,
    [`PATCH_${agencyClientContacts.PATCH_AGENCYCLIENTCONTACT}`]: patchAgencyClientContactValidator
    //import-path-configuration
};
