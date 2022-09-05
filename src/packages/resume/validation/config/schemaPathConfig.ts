import { partnerAccountResumes } from '../../routes/urls';
import { partnerAccountExperiences } from '../../routes/urls';
//import-urls

import { postPartnerAccountResumeValidator } from '../schemas/partnerAccountResume/postPartnerAccountResume';
import { putPartnerAccountResumeValidator } from '../schemas/partnerAccountResume/putPartnerAccountResume';
import { patchPartnerAccountResumeValidator } from '../schemas/partnerAccountResume/patchPartnerAccountResume';
import { postPartnerAccountExperienceValidator } from '../schemas/partnerAccountExperience/postPartnerAccountExperience';
import { putPartnerAccountExperienceValidator } from '../schemas/partnerAccountExperience/putPartnerAccountExperience';
import { patchPartnerAccountExperienceValidator } from '../schemas/partnerAccountExperience/patchPartnerAccountExperience';
//import-schema

export const schemaConfig = {
    [`POST_${partnerAccountResumes.POST_PARTNERACCOUNTRESUME}`]: postPartnerAccountResumeValidator,
    [`PUT_${partnerAccountResumes.PUT_PARTNERACCOUNTRESUME}`]: putPartnerAccountResumeValidator,
    [`PATCH_${partnerAccountResumes.PATCH_PARTNERACCOUNTRESUME}`]: patchPartnerAccountResumeValidator,
    [`POST_${partnerAccountExperiences.POST_PARTNERACCOUNTEXPERIENCE}`]: postPartnerAccountExperienceValidator,
    [`PUT_${partnerAccountExperiences.PUT_PARTNERACCOUNTEXPERIENCE}`]: putPartnerAccountExperienceValidator,
    [`PATCH_${partnerAccountExperiences.PATCH_PARTNERACCOUNTEXPERIENCE}`]: patchPartnerAccountExperienceValidator
    //import-path-configuration
};
