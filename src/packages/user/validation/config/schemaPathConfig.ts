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
import { partnerAccountProfileEducations } from '../../routes/urls';
import { educationalDegrees } from '../../routes/urls';
import { partnerAccountProfileWorks } from '../../routes/urls';
import { partnerAccountAgencyDetailedProfiles } from '../../routes/urls';
import { partnerAccountJobRecommendations } from '../../routes/urls';
import { partnerAccountJobFavorites } from '../../routes/urls';
import { partnerAccountResumeAgencies } from '../../routes/urls';
import { partnerAccountProfileProfessionalSkills } from '../../routes/urls';
import { temporaryPartners } from '../../routes/urls';
import { partnerAccountProfileAgencies } from '../../routes/urls';
import { permissionGroups } from '../../routes/urls';
import { roles } from '../../routes/urls';
import { partnerAccountRoles } from '../../routes/urls';
import { permissionTables } from '../../routes/urls';
import { permissionGroupTables } from '../../routes/urls';
import { rolePermissions } from '../../routes/urls';
import { agencyProfessionalSkills } from '../../routes/urls';
import { agencySkillLevels } from '../../routes/urls';
import { partnerAccountAgencyAgentAccountAgencyMemos } from '../../routes/urls';
import { agencyProfessionalSkillAgencySkillLevels } from '../../routes/urls';
import { agencyRolePermissions } from '../../routes/urls';
import { agentAccountAgencyRolePermissions } from '../../routes/urls';
import { agencyClientMemos } from '../../routes/urls';
import { agentAccountProfileSharings } from '../../routes/urls';
import { agencyClientContactMemos } from '../../routes/urls';
import { agentAccountAgencyCounselingTimesSlots } from '../../routes/urls';
import { meetingScheduleArrangementChoices } from '../../routes/urls';
import { meetingSchedules } from '../../routes/urls';
import { meetingScheduleCoordinations } from '../../routes/urls';
//import-urls

import { postPartnerLoginValidator } from '../schemas/auth/postPartnerLogin';
import { postAgentLoginValidator } from '../schemas/auth/postAgentLogin';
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
import { postAgencyValidator } from '../schemas/agency/postAgency';
import { putAgencyValidator } from '../schemas/agency/putAgency';
import { patchAgencyValidator } from '../schemas/agency/patchAgency';
import { postAgencyClientValidator } from '../schemas/agencyClient/postAgencyClient';
import { putAgencyClientValidator } from '../schemas/agencyClient/putAgencyClient';
import { patchAgencyClientValidator } from '../schemas/agencyClient/patchAgencyClient';
import { postAgencyClientContactValidator } from '../schemas/agencyClientContact/postAgencyClientContact';
import { putAgencyClientContactValidator } from '../schemas/agencyClientContact/putAgencyClientContact';
import { patchAgencyClientContactValidator } from '../schemas/agencyClientContact/patchAgencyClientContact';
import { postPartnerValidator } from '../schemas/partner/postPartner';
import { putPartnerValidator } from '../schemas/partner/putPartner';
import { patchPartnerValidator } from '../schemas/partner/patchPartner';
import { postPartnerAccountValidator } from '../schemas/partnerAccount/postPartnerAccount';
import { putPartnerAccountValidator } from '../schemas/partnerAccount/putPartnerAccount';
import { patchPartnerAccountValidator } from '../schemas/partnerAccount/patchPartnerAccount';
import { postPartnerAccountAgencyValidator } from '../schemas/partnerAccountAgency/postPartnerAccountAgency';
import { putPartnerAccountAgencyValidator } from '../schemas/partnerAccountAgency/putPartnerAccountAgency';
import { patchPartnerAccountAgencyValidator } from '../schemas/partnerAccountAgency/patchPartnerAccountAgency';
import { postPartnerAccountProfileValidator } from '../schemas/partnerAccountProfile/postPartnerAccountProfile';
import { putPartnerAccountProfileValidator } from '../schemas/partnerAccountProfile/putPartnerAccountProfile';
import { patchPartnerAccountProfileValidator } from '../schemas/partnerAccountProfile/patchPartnerAccountProfile';
import { postPartnerAccountProfileEducationValidator } from '../schemas/partnerAccountProfileEducation/postPartnerAccountProfileEducation';
import { putPartnerAccountProfileEducationValidator } from '../schemas/partnerAccountProfileEducation/putPartnerAccountProfileEducation';
import { patchPartnerAccountProfileEducationValidator } from '../schemas/partnerAccountProfileEducation/patchPartnerAccountProfileEducation';
import { postEducationalDegreeValidator } from '../schemas/educationalDegree/postEducationalDegree';
import { putEducationalDegreeValidator } from '../schemas/educationalDegree/putEducationalDegree';
import { patchEducationalDegreeValidator } from '../schemas/educationalDegree/patchEducationalDegree';
import { postPartnerAccountProfileWorkValidator } from '../schemas/partnerAccountProfileWork/postPartnerAccountProfileWork';
import { putPartnerAccountProfileWorkValidator } from '../schemas/partnerAccountProfileWork/putPartnerAccountProfileWork';
import { patchPartnerAccountProfileWorkValidator } from '../schemas/partnerAccountProfileWork/patchPartnerAccountProfileWork';
import { postPartnerAccountAgencyDetailedProfileValidator } from '../schemas/partnerAccountAgencyDetailedProfile/postPartnerAccountAgencyDetailedProfile';
import { putPartnerAccountAgencyDetailedProfileValidator } from '../schemas/partnerAccountAgencyDetailedProfile/putPartnerAccountAgencyDetailedProfile';
import { patchPartnerAccountAgencyDetailedProfileValidator } from '../schemas/partnerAccountAgencyDetailedProfile/patchPartnerAccountAgencyDetailedProfile';
import { postPartnerAccountJobRecommendationValidator } from '../schemas/partnerAccountJobRecommendation/postPartnerAccountJobRecommendation';
import { putPartnerAccountJobRecommendationValidator } from '../schemas/partnerAccountJobRecommendation/putPartnerAccountJobRecommendation';
import { patchPartnerAccountJobRecommendationValidator } from '../schemas/partnerAccountJobRecommendation/patchPartnerAccountJobRecommendation';
import { postPartnerAccountJobFavoriteValidator } from '../schemas/partnerAccountJobFavorite/postPartnerAccountJobFavorite';
import { putPartnerAccountJobFavoriteValidator } from '../schemas/partnerAccountJobFavorite/putPartnerAccountJobFavorite';
import { patchPartnerAccountJobFavoriteValidator } from '../schemas/partnerAccountJobFavorite/patchPartnerAccountJobFavorite';
import { postPartnerAccountResumeAgencyValidator } from '../schemas/partnerAccountResumeAgency/postPartnerAccountResumeAgency';
import { putPartnerAccountResumeAgencyValidator } from '../schemas/partnerAccountResumeAgency/putPartnerAccountResumeAgency';
import { patchPartnerAccountResumeAgencyValidator } from '../schemas/partnerAccountResumeAgency/patchPartnerAccountResumeAgency';
import { postPartnerAccountProfileProfessionalSkillValidator } from '../schemas/partnerAccountProfileProfessionalSkill/postPartnerAccountProfileProfessionalSkill';
import { putPartnerAccountProfileProfessionalSkillValidator } from '../schemas/partnerAccountProfileProfessionalSkill/putPartnerAccountProfileProfessionalSkill';
import { patchPartnerAccountProfileProfessionalSkillValidator } from '../schemas/partnerAccountProfileProfessionalSkill/patchPartnerAccountProfileProfessionalSkill';
import { postTemporaryPartnerValidator } from '../schemas/temporaryPartner/postTemporaryPartner';
import { putTemporaryPartnerValidator } from '../schemas/temporaryPartner/putTemporaryPartner';
import { patchTemporaryPartnerValidator } from '../schemas/temporaryPartner/patchTemporaryPartner';
import { postPartnerAccountProfileAgencyValidator } from '../schemas/partnerAccountProfileAgency/postPartnerAccountProfileAgency';
import { putPartnerAccountProfileAgencyValidator } from '../schemas/partnerAccountProfileAgency/putPartnerAccountProfileAgency';
import { patchPartnerAccountProfileAgencyValidator } from '../schemas/partnerAccountProfileAgency/patchPartnerAccountProfileAgency';
import { postPermissionGroupValidator } from '../schemas/permissionGroup/postPermissionGroup';
import { putPermissionGroupValidator } from '../schemas/permissionGroup/putPermissionGroup';
import { patchPermissionGroupValidator } from '../schemas/permissionGroup/patchPermissionGroup';
import { postRoleValidator } from '../schemas/role/postRole';
import { putRoleValidator } from '../schemas/role/putRole';
import { patchRoleValidator } from '../schemas/role/patchRole';
import { postPartnerAccountRoleValidator } from '../schemas/partnerAccountRole/postPartnerAccountRole';
import { putPartnerAccountRoleValidator } from '../schemas/partnerAccountRole/putPartnerAccountRole';
import { patchPartnerAccountRoleValidator } from '../schemas/partnerAccountRole/patchPartnerAccountRole';
import { postPermissionTableValidator } from '../schemas/permissionTable/postPermissionTable';
import { putPermissionTableValidator } from '../schemas/permissionTable/putPermissionTable';
import { patchPermissionTableValidator } from '../schemas/permissionTable/patchPermissionTable';
import { postPermissionGroupTableValidator } from '../schemas/permissionGroupTable/postPermissionGroupTable';
import { putPermissionGroupTableValidator } from '../schemas/permissionGroupTable/putPermissionGroupTable';
import { patchPermissionGroupTableValidator } from '../schemas/permissionGroupTable/patchPermissionGroupTable';
import { postRolePermissionValidator } from '../schemas/rolePermission/postRolePermission';
import { putRolePermissionValidator } from '../schemas/rolePermission/putRolePermission';
import { patchRolePermissionValidator } from '../schemas/rolePermission/patchRolePermission';
import { postAgencyProfessionalSkillValidator } from '../schemas/agencyProfessionalSkill/postAgencyProfessionalSkill';
import { putAgencyProfessionalSkillValidator } from '../schemas/agencyProfessionalSkill/putAgencyProfessionalSkill';
import { patchAgencyProfessionalSkillValidator } from '../schemas/agencyProfessionalSkill/patchAgencyProfessionalSkill';
import { postAgencySkillLevelValidator } from '../schemas/agencySkillLevel/postAgencySkillLevel';
import { putAgencySkillLevelValidator } from '../schemas/agencySkillLevel/putAgencySkillLevel';
import { patchAgencySkillLevelValidator } from '../schemas/agencySkillLevel/patchAgencySkillLevel';
import { postPartnerAccountAgencyAgentAccountAgencyMemoValidator } from '../schemas/partnerAccountAgencyAgentAccountAgencyMemo/postPartnerAccountAgencyAgentAccountAgencyMemo';
import { putPartnerAccountAgencyAgentAccountAgencyMemoValidator } from '../schemas/partnerAccountAgencyAgentAccountAgencyMemo/putPartnerAccountAgencyAgentAccountAgencyMemo';
import { patchPartnerAccountAgencyAgentAccountAgencyMemoValidator } from '../schemas/partnerAccountAgencyAgentAccountAgencyMemo/patchPartnerAccountAgencyAgentAccountAgencyMemo';
import { postAgencyProfessionalSkillAgencySkillLevelValidator } from '../schemas/agencyProfessionalSkillAgencySkillLevel/postAgencyProfessionalSkillAgencySkillLevel';
import { putAgencyProfessionalSkillAgencySkillLevelValidator } from '../schemas/agencyProfessionalSkillAgencySkillLevel/putAgencyProfessionalSkillAgencySkillLevel';
import { patchAgencyProfessionalSkillAgencySkillLevelValidator } from '../schemas/agencyProfessionalSkillAgencySkillLevel/patchAgencyProfessionalSkillAgencySkillLevel';
import { postAgencyRolePermissionValidator } from '../schemas/agencyRolePermission/postAgencyRolePermission';
import { putAgencyRolePermissionValidator } from '../schemas/agencyRolePermission/putAgencyRolePermission';
import { patchAgencyRolePermissionValidator } from '../schemas/agencyRolePermission/patchAgencyRolePermission';
import { postAgentAccountAgencyRolePermissionValidator } from '../schemas/agentAccountAgencyRolePermission/postAgentAccountAgencyRolePermission';
import { putAgentAccountAgencyRolePermissionValidator } from '../schemas/agentAccountAgencyRolePermission/putAgentAccountAgencyRolePermission';
import { patchAgentAccountAgencyRolePermissionValidator } from '../schemas/agentAccountAgencyRolePermission/patchAgentAccountAgencyRolePermission';
import { postAgencyClientMemoValidator } from '../schemas/agencyClientMemo/postAgencyClientMemo';
import { putAgencyClientMemoValidator } from '../schemas/agencyClientMemo/putAgencyClientMemo';
import { patchAgencyClientMemoValidator } from '../schemas/agencyClientMemo/patchAgencyClientMemo';
import { postAgentAccountProfileSharingValidator } from '../schemas/agentAccountProfileSharing/postAgentAccountProfileSharing';
import { putAgentAccountProfileSharingValidator } from '../schemas/agentAccountProfileSharing/putAgentAccountProfileSharing';
import { patchAgentAccountProfileSharingValidator } from '../schemas/agentAccountProfileSharing/patchAgentAccountProfileSharing';
import { postAgencyClientContactMemoValidator } from '../schemas/agencyClientContactMemo/postAgencyClientContactMemo';
import { putAgencyClientContactMemoValidator } from '../schemas/agencyClientContactMemo/putAgencyClientContactMemo';
import { patchAgencyClientContactMemoValidator } from '../schemas/agencyClientContactMemo/patchAgencyClientContactMemo';
import { postAgentAccountAgencyCounselingTimesSlotValidator } from '../schemas/agentAccountAgencyCounselingTimesSlot/postAgentAccountAgencyCounselingTimesSlot';
import { putAgentAccountAgencyCounselingTimesSlotValidator } from '../schemas/agentAccountAgencyCounselingTimesSlot/putAgentAccountAgencyCounselingTimesSlot';
import { patchAgentAccountAgencyCounselingTimesSlotValidator } from '../schemas/agentAccountAgencyCounselingTimesSlot/patchAgentAccountAgencyCounselingTimesSlot';
import { postMeetingScheduleArrangementChoiceValidator } from '../schemas/meetingScheduleArrangementChoice/postMeetingScheduleArrangementChoice';
import { putMeetingScheduleArrangementChoiceValidator } from '../schemas/meetingScheduleArrangementChoice/putMeetingScheduleArrangementChoice';
import { patchMeetingScheduleArrangementChoiceValidator } from '../schemas/meetingScheduleArrangementChoice/patchMeetingScheduleArrangementChoice';
import { postMeetingScheduleValidator } from '../schemas/meetingSchedule/postMeetingSchedule';
import { putMeetingScheduleValidator } from '../schemas/meetingSchedule/putMeetingSchedule';
import { patchMeetingScheduleValidator } from '../schemas/meetingSchedule/patchMeetingSchedule';
import { postMeetingScheduleCoordinationValidator } from '../schemas/meetingScheduleCoordination/postMeetingScheduleCoordination';
import { putMeetingScheduleCoordinationValidator } from '../schemas/meetingScheduleCoordination/putMeetingScheduleCoordination';
import { patchMeetingScheduleCoordinationValidator } from '../schemas/meetingScheduleCoordination/patchMeetingScheduleCoordination';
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
    [`PATCH_${agencyClientContacts.PATCH_AGENCYCLIENTCONTACT}`]: patchAgencyClientContactValidator,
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
    [`POST_${agencies.POST_AGENCY}`]: postAgencyValidator,
    [`PUT_${agencies.PUT_AGENCY}`]: putAgencyValidator,
    [`PATCH_${agencies.PATCH_AGENCY}`]: patchAgencyValidator,
    [`POST_${agencyClients.POST_AGENCYCLIENT}`]: postAgencyClientValidator,
    [`PUT_${agencyClients.PUT_AGENCYCLIENT}`]: putAgencyClientValidator,
    [`PATCH_${agencyClients.PATCH_AGENCYCLIENT}`]: patchAgencyClientValidator,
    [`POST_${agencyClientContacts.POST_AGENCYCLIENTCONTACT}`]: postAgencyClientContactValidator,
    [`PUT_${agencyClientContacts.PUT_AGENCYCLIENTCONTACT}`]: putAgencyClientContactValidator,
    [`PATCH_${agencyClientContacts.PATCH_AGENCYCLIENTCONTACT}`]: patchAgencyClientContactValidator,
    [`POST_${partners.POST_PARTNER}`]: postPartnerValidator,
    [`PUT_${partners.PUT_PARTNER}`]: putPartnerValidator,
    [`PATCH_${partners.PATCH_PARTNER}`]: patchPartnerValidator,
    [`POST_${partnerAccounts.POST_PARTNERACCOUNT}`]: postPartnerAccountValidator,
    [`PUT_${partnerAccounts.PUT_PARTNERACCOUNT}`]: putPartnerAccountValidator,
    [`PATCH_${partnerAccounts.PATCH_PARTNERACCOUNT}`]: patchPartnerAccountValidator,
    [`POST_${partnerAccountAgencies.POST_PARTNERACCOUNTAGENCY}`]: postPartnerAccountAgencyValidator,
    [`PUT_${partnerAccountAgencies.PUT_PARTNERACCOUNTAGENCY}`]: putPartnerAccountAgencyValidator,
    [`PATCH_${partnerAccountAgencies.PATCH_PARTNERACCOUNTAGENCY}`]: patchPartnerAccountAgencyValidator,
    [`POST_${partnerAccountProfiles.POST_PARTNERACCOUNTPROFILE}`]: postPartnerAccountProfileValidator,
    [`PUT_${partnerAccountProfiles.PUT_PARTNERACCOUNTPROFILE}`]: putPartnerAccountProfileValidator,
    [`PATCH_${partnerAccountProfiles.PATCH_PARTNERACCOUNTPROFILE}`]: patchPartnerAccountProfileValidator,
    [`POST_${partnerAccountProfileEducations.POST_PARTNERACCOUNTPROFILEEDUCATION}`]:
        postPartnerAccountProfileEducationValidator,
    [`PUT_${partnerAccountProfileEducations.PUT_PARTNERACCOUNTPROFILEEDUCATION}`]:
        putPartnerAccountProfileEducationValidator,
    [`PATCH_${partnerAccountProfileEducations.PATCH_PARTNERACCOUNTPROFILEEDUCATION}`]:
        patchPartnerAccountProfileEducationValidator,
    [`POST_${educationalDegrees.POST_EDUCATIONALDEGREE}`]: postEducationalDegreeValidator,
    [`PUT_${educationalDegrees.PUT_EDUCATIONALDEGREE}`]: putEducationalDegreeValidator,
    [`PATCH_${educationalDegrees.PATCH_EDUCATIONALDEGREE}`]: patchEducationalDegreeValidator,
    [`POST_${partnerAccountProfileWorks.POST_PARTNERACCOUNTPROFILEWORK}`]: postPartnerAccountProfileWorkValidator,
    [`PUT_${partnerAccountProfileWorks.PUT_PARTNERACCOUNTPROFILEWORK}`]: putPartnerAccountProfileWorkValidator,
    [`PATCH_${partnerAccountProfileWorks.PATCH_PARTNERACCOUNTPROFILEWORK}`]: patchPartnerAccountProfileWorkValidator,
    [`POST_${partnerAccountAgencyDetailedProfiles.POST_PARTNERACCOUNTAGENCYDETAILEDPROFILE}`]:
        postPartnerAccountAgencyDetailedProfileValidator,
    [`PUT_${partnerAccountAgencyDetailedProfiles.PUT_PARTNERACCOUNTAGENCYDETAILEDPROFILE}`]:
        putPartnerAccountAgencyDetailedProfileValidator,
    [`PATCH_${partnerAccountAgencyDetailedProfiles.PATCH_PARTNERACCOUNTAGENCYDETAILEDPROFILE}`]:
        patchPartnerAccountAgencyDetailedProfileValidator,
    [`POST_${partnerAccountJobRecommendations.POST_PARTNERACCOUNTJOBRECOMMENDATION}`]:
        postPartnerAccountJobRecommendationValidator,
    [`PUT_${partnerAccountJobRecommendations.PUT_PARTNERACCOUNTJOBRECOMMENDATION}`]:
        putPartnerAccountJobRecommendationValidator,
    [`PATCH_${partnerAccountJobRecommendations.PATCH_PARTNERACCOUNTJOBRECOMMENDATION}`]:
        patchPartnerAccountJobRecommendationValidator,
    [`POST_${partnerAccountJobFavorites.POST_PARTNERACCOUNTJOBFAVORITE}`]: postPartnerAccountJobFavoriteValidator,
    [`PUT_${partnerAccountJobFavorites.PUT_PARTNERACCOUNTJOBFAVORITE}`]: putPartnerAccountJobFavoriteValidator,
    [`PATCH_${partnerAccountJobFavorites.PATCH_PARTNERACCOUNTJOBFAVORITE}`]: patchPartnerAccountJobFavoriteValidator,
    [`POST_${partnerAccountResumeAgencies.POST_PARTNERACCOUNTRESUMEAGENCY}`]: postPartnerAccountResumeAgencyValidator,
    [`PUT_${partnerAccountResumeAgencies.PUT_PARTNERACCOUNTRESUMEAGENCY}`]: putPartnerAccountResumeAgencyValidator,
    [`PATCH_${partnerAccountResumeAgencies.PATCH_PARTNERACCOUNTRESUMEAGENCY}`]:
        patchPartnerAccountResumeAgencyValidator,
    [`POST_${partnerAccountProfileProfessionalSkills.POST_PARTNERACCOUNTPROFILEPROFESSIONALSKILL}`]:
        postPartnerAccountProfileProfessionalSkillValidator,
    [`PUT_${partnerAccountProfileProfessionalSkills.PUT_PARTNERACCOUNTPROFILEPROFESSIONALSKILL}`]:
        putPartnerAccountProfileProfessionalSkillValidator,
    [`PATCH_${partnerAccountProfileProfessionalSkills.PATCH_PARTNERACCOUNTPROFILEPROFESSIONALSKILL}`]:
        patchPartnerAccountProfileProfessionalSkillValidator,
    [`POST_${temporaryPartners.POST_TEMPORARYPARTNER}`]: postTemporaryPartnerValidator,
    [`PUT_${temporaryPartners.PUT_TEMPORARYPARTNER}`]: putTemporaryPartnerValidator,
    [`PATCH_${temporaryPartners.PATCH_TEMPORARYPARTNER}`]: patchTemporaryPartnerValidator,
    [`POST_${partnerAccountProfileAgencies.POST_PARTNERACCOUNTPROFILEAGENCY}`]:
        postPartnerAccountProfileAgencyValidator,
    [`PUT_${partnerAccountProfileAgencies.PUT_PARTNERACCOUNTPROFILEAGENCY}`]: putPartnerAccountProfileAgencyValidator,
    [`PATCH_${partnerAccountProfileAgencies.PATCH_PARTNERACCOUNTPROFILEAGENCY}`]:
        patchPartnerAccountProfileAgencyValidator,
    [`POST_${permissionGroups.POST_PERMISSIONGROUP}`]: postPermissionGroupValidator,
    [`PUT_${permissionGroups.PUT_PERMISSIONGROUP}`]: putPermissionGroupValidator,
    [`PATCH_${permissionGroups.PATCH_PERMISSIONGROUP}`]: patchPermissionGroupValidator,
    [`POST_${roles.POST_ROLE}`]: postRoleValidator,
    [`PUT_${roles.PUT_ROLE}`]: putRoleValidator,
    [`PATCH_${roles.PATCH_ROLE}`]: patchRoleValidator,
    [`POST_${partnerAccountRoles.POST_PARTNERACCOUNTROLE}`]: postPartnerAccountRoleValidator,
    [`PUT_${partnerAccountRoles.PUT_PARTNERACCOUNTROLE}`]: putPartnerAccountRoleValidator,
    [`PATCH_${partnerAccountRoles.PATCH_PARTNERACCOUNTROLE}`]: patchPartnerAccountRoleValidator,
    [`POST_${permissionTables.POST_PERMISSIONTABLE}`]: postPermissionTableValidator,
    [`PUT_${permissionTables.PUT_PERMISSIONTABLE}`]: putPermissionTableValidator,
    [`PATCH_${permissionTables.PATCH_PERMISSIONTABLE}`]: patchPermissionTableValidator,
    [`POST_${permissionGroupTables.POST_PERMISSIONGROUPTABLE}`]: postPermissionGroupTableValidator,
    [`PUT_${permissionGroupTables.PUT_PERMISSIONGROUPTABLE}`]: putPermissionGroupTableValidator,
    [`PATCH_${permissionGroupTables.PATCH_PERMISSIONGROUPTABLE}`]: patchPermissionGroupTableValidator,
    [`POST_${rolePermissions.POST_ROLEPERMISSION}`]: postRolePermissionValidator,
    [`PUT_${rolePermissions.PUT_ROLEPERMISSION}`]: putRolePermissionValidator,
    [`PATCH_${rolePermissions.PATCH_ROLEPERMISSION}`]: patchRolePermissionValidator,
    [`POST_${agencyProfessionalSkills.POST_AGENCYPROFESSIONALSKILL}`]: postAgencyProfessionalSkillValidator,
    [`PUT_${agencyProfessionalSkills.PUT_AGENCYPROFESSIONALSKILL}`]: putAgencyProfessionalSkillValidator,
    [`PATCH_${agencyProfessionalSkills.PATCH_AGENCYPROFESSIONALSKILL}`]: patchAgencyProfessionalSkillValidator,
    [`POST_${agencySkillLevels.POST_AGENCYSKILLLEVEL}`]: postAgencySkillLevelValidator,
    [`PUT_${agencySkillLevels.PUT_AGENCYSKILLLEVEL}`]: putAgencySkillLevelValidator,
    [`PATCH_${agencySkillLevels.PATCH_AGENCYSKILLLEVEL}`]: patchAgencySkillLevelValidator,
    [`POST_${partnerAccountAgencyAgentAccountAgencyMemos.POST_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO}`]:
        postPartnerAccountAgencyAgentAccountAgencyMemoValidator,
    [`PUT_${partnerAccountAgencyAgentAccountAgencyMemos.PUT_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO}`]:
        putPartnerAccountAgencyAgentAccountAgencyMemoValidator,
    [`PATCH_${partnerAccountAgencyAgentAccountAgencyMemos.PATCH_PARTNERACCOUNTAGENCYAGENTACCOUNTAGENCYMEMO}`]:
        patchPartnerAccountAgencyAgentAccountAgencyMemoValidator,
    [`POST_${agencyProfessionalSkillAgencySkillLevels.POST_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL}`]:
        postAgencyProfessionalSkillAgencySkillLevelValidator,
    [`PUT_${agencyProfessionalSkillAgencySkillLevels.PUT_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL}`]:
        putAgencyProfessionalSkillAgencySkillLevelValidator,
    [`PATCH_${agencyProfessionalSkillAgencySkillLevels.PATCH_AGENCYPROFESSIONALSKILLAGENCYSKILLLEVEL}`]:
        patchAgencyProfessionalSkillAgencySkillLevelValidator,
    [`POST_${agencyRolePermissions.POST_AGENCYROLEPERMISSION}`]: postAgencyRolePermissionValidator,
    [`PUT_${agencyRolePermissions.PUT_AGENCYROLEPERMISSION}`]: putAgencyRolePermissionValidator,
    [`PATCH_${agencyRolePermissions.PATCH_AGENCYROLEPERMISSION}`]: patchAgencyRolePermissionValidator,
    [`POST_${agentAccountAgencyRolePermissions.POST_AGENTACCOUNTAGENCYROLEPERMISSION}`]:
        postAgentAccountAgencyRolePermissionValidator,
    [`PUT_${agentAccountAgencyRolePermissions.PUT_AGENTACCOUNTAGENCYROLEPERMISSION}`]:
        putAgentAccountAgencyRolePermissionValidator,
    [`PATCH_${agentAccountAgencyRolePermissions.PATCH_AGENTACCOUNTAGENCYROLEPERMISSION}`]:
        patchAgentAccountAgencyRolePermissionValidator,
    [`POST_${agencyClientMemos.POST_AGENCYCLIENTMEMO}`]: postAgencyClientMemoValidator,
    [`PUT_${agencyClientMemos.PUT_AGENCYCLIENTMEMO}`]: putAgencyClientMemoValidator,
    [`PATCH_${agencyClientMemos.PATCH_AGENCYCLIENTMEMO}`]: patchAgencyClientMemoValidator,
    [`POST_${agentAccountProfileSharings.POST_AGENTACCOUNTPROFILESHARING}`]: postAgentAccountProfileSharingValidator,
    [`PUT_${agentAccountProfileSharings.PUT_AGENTACCOUNTPROFILESHARING}`]: putAgentAccountProfileSharingValidator,
    [`PATCH_${agentAccountProfileSharings.PATCH_AGENTACCOUNTPROFILESHARING}`]: patchAgentAccountProfileSharingValidator,
    [`POST_${agencyClientContactMemos.POST_AGENCYCLIENTCONTACTMEMO}`]: postAgencyClientContactMemoValidator,
    [`PUT_${agencyClientContactMemos.PUT_AGENCYCLIENTCONTACTMEMO}`]: putAgencyClientContactMemoValidator,
    [`PATCH_${agencyClientContactMemos.PATCH_AGENCYCLIENTCONTACTMEMO}`]: patchAgencyClientContactMemoValidator,
    [`POST_${agentAccountAgencyCounselingTimesSlots.POST_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT}`]:
        postAgentAccountAgencyCounselingTimesSlotValidator,
    [`PUT_${agentAccountAgencyCounselingTimesSlots.PUT_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT}`]:
        putAgentAccountAgencyCounselingTimesSlotValidator,
    [`PATCH_${agentAccountAgencyCounselingTimesSlots.PATCH_AGENTACCOUNTAGENCYCOUNSELINGTIMESSLOT}`]:
        patchAgentAccountAgencyCounselingTimesSlotValidator,
    [`POST_${meetingScheduleArrangementChoices.POST_MEETINGSCHEDULEARRANGEMENTCHOICE}`]:
        postMeetingScheduleArrangementChoiceValidator,
    [`PUT_${meetingScheduleArrangementChoices.PUT_MEETINGSCHEDULEARRANGEMENTCHOICE}`]:
        putMeetingScheduleArrangementChoiceValidator,
    [`PATCH_${meetingScheduleArrangementChoices.PATCH_MEETINGSCHEDULEARRANGEMENTCHOICE}`]:
        patchMeetingScheduleArrangementChoiceValidator,
    [`POST_${meetingSchedules.POST_MEETINGSCHEDULE}`]: postMeetingScheduleValidator,
    [`PUT_${meetingSchedules.PUT_MEETINGSCHEDULE}`]: putMeetingScheduleValidator,
    [`PATCH_${meetingSchedules.PATCH_MEETINGSCHEDULE}`]: patchMeetingScheduleValidator,
    [`POST_${meetingScheduleCoordinations.POST_MEETINGSCHEDULECOORDINATION}`]: postMeetingScheduleCoordinationValidator,
    [`PUT_${meetingScheduleCoordinations.PUT_MEETINGSCHEDULECOORDINATION}`]: putMeetingScheduleCoordinationValidator,
    [`PATCH_${meetingScheduleCoordinations.PATCH_MEETINGSCHEDULECOORDINATION}`]:
        patchMeetingScheduleCoordinationValidator
    //import-path-configuration
};
