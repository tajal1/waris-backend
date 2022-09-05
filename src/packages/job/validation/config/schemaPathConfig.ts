import { jobs } from '../../routes/urls';
import { jobSalesAgents } from '../../routes/urls';
import { jobRequiredProfessionalSkills } from '../../routes/urls';
import { agencyJobProgressStages } from '../../routes/urls';
import { agencyJobActionSettings } from '../../routes/urls';
import { agencyJobProgressStageStates } from '../../routes/urls';
import { jobProgresses } from '../../routes/urls';
import { jobProgressFlows } from '../../routes/urls';
import { agencyJobActionSettingActionTransitions } from '../../routes/urls';
import { jobContractTypes } from '../../routes/urls';
import { jobWorkStyles } from '../../routes/urls';
import { jobProfessionTypes } from '../../routes/urls';
import { jobActionSettingPermissionAgencyRoles } from '../../routes/urls';
import { agencyJobActionSettingGroups } from '../../routes/urls';
//import-urls

import { postJobValidator } from '../schemas/job/postJob';
import { putJobValidator } from '../schemas/job/putJob';
import { patchJobValidator } from '../schemas/job/patchJob';
import { postJobSalesAgentValidator } from '../schemas/jobSalesAgent/postJobSalesAgent';
import { putJobSalesAgentValidator } from '../schemas/jobSalesAgent/putJobSalesAgent';
import { patchJobSalesAgentValidator } from '../schemas/jobSalesAgent/patchJobSalesAgent';
import { postJobRequiredProfessionalSkillValidator } from '../schemas/jobRequiredProfessionalSkill/postJobRequiredProfessionalSkill';
import { putJobRequiredProfessionalSkillValidator } from '../schemas/jobRequiredProfessionalSkill/putJobRequiredProfessionalSkill';
import { patchJobRequiredProfessionalSkillValidator } from '../schemas/jobRequiredProfessionalSkill/patchJobRequiredProfessionalSkill';
import { postAgencyJobProgressStageValidator } from '../schemas/agencyJobProgressStage/postAgencyJobProgressStage';
import { putAgencyJobProgressStageValidator } from '../schemas/agencyJobProgressStage/putAgencyJobProgressStage';
import { patchAgencyJobProgressStageValidator } from '../schemas/agencyJobProgressStage/patchAgencyJobProgressStage';
import { postAgencyJobActionSettingValidator } from '../schemas/agencyJobActionSetting/postAgencyJobActionSetting';
import { putAgencyJobActionSettingValidator } from '../schemas/agencyJobActionSetting/putAgencyJobActionSetting';
import { patchAgencyJobActionSettingValidator } from '../schemas/agencyJobActionSetting/patchAgencyJobActionSetting';
import { postAgencyJobProgressStageStateValidator } from '../schemas/agencyJobProgressStageState/postAgencyJobProgressStageState';
import { putAgencyJobProgressStageStateValidator } from '../schemas/agencyJobProgressStageState/putAgencyJobProgressStageState';
import { patchAgencyJobProgressStageStateValidator } from '../schemas/agencyJobProgressStageState/patchAgencyJobProgressStageState';
import { postJobProgressValidator } from '../schemas/jobProgress/postJobProgress';
import { putJobProgressValidator } from '../schemas/jobProgress/putJobProgress';
import { patchJobProgressValidator } from '../schemas/jobProgress/patchJobProgress';
import { postJobProgressFlowValidator } from '../schemas/jobProgressFlow/postJobProgressFlow';
import { putJobProgressFlowValidator } from '../schemas/jobProgressFlow/putJobProgressFlow';
import { patchJobProgressFlowValidator } from '../schemas/jobProgressFlow/patchJobProgressFlow';
import { postAgencyJobActionSettingActionTransitionValidator } from '../schemas/agencyJobActionSettingActionTransition/postAgencyJobActionSettingActionTransition';
import { putAgencyJobActionSettingActionTransitionValidator } from '../schemas/agencyJobActionSettingActionTransition/putAgencyJobActionSettingActionTransition';
import { patchAgencyJobActionSettingActionTransitionValidator } from '../schemas/agencyJobActionSettingActionTransition/patchAgencyJobActionSettingActionTransition';
import { postJobContractTypeValidator } from '../schemas/jobContractType/postJobContractType';
import { putJobContractTypeValidator } from '../schemas/jobContractType/putJobContractType';
import { patchJobContractTypeValidator } from '../schemas/jobContractType/patchJobContractType';
import { postJobWorkStyleValidator } from '../schemas/jobWorkStyle/postJobWorkStyle';
import { putJobWorkStyleValidator } from '../schemas/jobWorkStyle/putJobWorkStyle';
import { patchJobWorkStyleValidator } from '../schemas/jobWorkStyle/patchJobWorkStyle';
import { postJobProfessionTypeValidator } from '../schemas/jobProfessionType/postJobProfessionType';
import { putJobProfessionTypeValidator } from '../schemas/jobProfessionType/putJobProfessionType';
import { patchJobProfessionTypeValidator } from '../schemas/jobProfessionType/patchJobProfessionType';
import { postJobActionSettingPermissionAgencyRoleValidator } from '../schemas/jobActionSettingPermissionAgencyRole/postJobActionSettingPermissionAgencyRole';
import { putJobActionSettingPermissionAgencyRoleValidator } from '../schemas/jobActionSettingPermissionAgencyRole/putJobActionSettingPermissionAgencyRole';
import { patchJobActionSettingPermissionAgencyRoleValidator } from '../schemas/jobActionSettingPermissionAgencyRole/patchJobActionSettingPermissionAgencyRole';
import { postAgencyJobActionSettingGroupValidator } from '../schemas/agencyJobActionSettingGroup/postAgencyJobActionSettingGroup';
import { putAgencyJobActionSettingGroupValidator } from '../schemas/agencyJobActionSettingGroup/putAgencyJobActionSettingGroup';
import { patchAgencyJobActionSettingGroupValidator } from '../schemas/agencyJobActionSettingGroup/patchAgencyJobActionSettingGroup';
//import-schema

export const schemaConfig = {
    [`POST_${jobs.POST_JOB}`]: postJobValidator,
    [`PUT_${jobs.PUT_JOB}`]: putJobValidator,
    [`PATCH_${jobs.PATCH_JOB}`]: patchJobValidator,
    [`POST_${jobSalesAgents.POST_JOBSALESAGENT}`]: postJobSalesAgentValidator,
    [`PUT_${jobSalesAgents.PUT_JOBSALESAGENT}`]: putJobSalesAgentValidator,
    [`PATCH_${jobSalesAgents.PATCH_JOBSALESAGENT}`]: patchJobSalesAgentValidator,
    [`POST_${jobRequiredProfessionalSkills.POST_JOBREQUIREDPROFESSIONALSKILL}`]:
        postJobRequiredProfessionalSkillValidator,
    [`PUT_${jobRequiredProfessionalSkills.PUT_JOBREQUIREDPROFESSIONALSKILL}`]: putJobRequiredProfessionalSkillValidator,
    [`PATCH_${jobRequiredProfessionalSkills.PATCH_JOBREQUIREDPROFESSIONALSKILL}`]:
        patchJobRequiredProfessionalSkillValidator,
    [`POST_${agencyJobProgressStages.POST_AGENCYJOBPROGRESSSTAGE}`]: postAgencyJobProgressStageValidator,
    [`PUT_${agencyJobProgressStages.PUT_AGENCYJOBPROGRESSSTAGE}`]: putAgencyJobProgressStageValidator,
    [`PATCH_${agencyJobProgressStages.PATCH_AGENCYJOBPROGRESSSTAGE}`]: patchAgencyJobProgressStageValidator,
    [`POST_${agencyJobActionSettings.POST_AGENCYJOBACTIONSETTING}`]: postAgencyJobActionSettingValidator,
    [`PUT_${agencyJobActionSettings.PUT_AGENCYJOBACTIONSETTING}`]: putAgencyJobActionSettingValidator,
    [`PATCH_${agencyJobActionSettings.PATCH_AGENCYJOBACTIONSETTING}`]: patchAgencyJobActionSettingValidator,
    [`POST_${agencyJobProgressStageStates.POST_AGENCYJOBPROGRESSSTAGESTATE}`]: postAgencyJobProgressStageStateValidator,
    [`PUT_${agencyJobProgressStageStates.PUT_AGENCYJOBPROGRESSSTAGESTATE}`]: putAgencyJobProgressStageStateValidator,
    [`PATCH_${agencyJobProgressStageStates.PATCH_AGENCYJOBPROGRESSSTAGESTATE}`]:
        patchAgencyJobProgressStageStateValidator,
    [`POST_${jobProgresses.POST_JOBPROGRESS}`]: postJobProgressValidator,
    [`PUT_${jobProgresses.PUT_JOBPROGRESS}`]: putJobProgressValidator,
    [`PATCH_${jobProgresses.PATCH_JOBPROGRESS}`]: patchJobProgressValidator,
    [`POST_${jobProgressFlows.POST_JOBPROGRESSFLOW}`]: postJobProgressFlowValidator,
    [`PUT_${jobProgressFlows.PUT_JOBPROGRESSFLOW}`]: putJobProgressFlowValidator,
    [`PATCH_${jobProgressFlows.PATCH_JOBPROGRESSFLOW}`]: patchJobProgressFlowValidator,
    [`POST_${agencyJobActionSettingActionTransitions.POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION}`]:
        postAgencyJobActionSettingActionTransitionValidator,
    [`PUT_${agencyJobActionSettingActionTransitions.PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION}`]:
        putAgencyJobActionSettingActionTransitionValidator,
    [`PATCH_${agencyJobActionSettingActionTransitions.PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION}`]:
        patchAgencyJobActionSettingActionTransitionValidator,
    [`POST_${jobContractTypes.POST_JOBCONTRACTTYPE}`]: postJobContractTypeValidator,
    [`PUT_${jobContractTypes.PUT_JOBCONTRACTTYPE}`]: putJobContractTypeValidator,
    [`PATCH_${jobContractTypes.PATCH_JOBCONTRACTTYPE}`]: patchJobContractTypeValidator,
    [`POST_${jobWorkStyles.POST_JOBWORKSTYLE}`]: postJobWorkStyleValidator,
    [`PUT_${jobWorkStyles.PUT_JOBWORKSTYLE}`]: putJobWorkStyleValidator,
    [`PATCH_${jobWorkStyles.PATCH_JOBWORKSTYLE}`]: patchJobWorkStyleValidator,
    [`POST_${jobProfessionTypes.POST_JOBPROFESSIONTYPE}`]: postJobProfessionTypeValidator,
    [`PUT_${jobProfessionTypes.PUT_JOBPROFESSIONTYPE}`]: putJobProfessionTypeValidator,
    [`PATCH_${jobProfessionTypes.PATCH_JOBPROFESSIONTYPE}`]: patchJobProfessionTypeValidator,
    [`POST_${jobActionSettingPermissionAgencyRoles.POST_JOBACTIONSETTINGPERMISSIONAGENCYROLE}`]:
        postJobActionSettingPermissionAgencyRoleValidator,
    [`PUT_${jobActionSettingPermissionAgencyRoles.PUT_JOBACTIONSETTINGPERMISSIONAGENCYROLE}`]:
        putJobActionSettingPermissionAgencyRoleValidator,
    [`PATCH_${jobActionSettingPermissionAgencyRoles.PATCH_JOBACTIONSETTINGPERMISSIONAGENCYROLE}`]:
        patchJobActionSettingPermissionAgencyRoleValidator,
    [`POST_${agencyJobActionSettingGroups.POST_AGENCYJOBACTIONSETTINGGROUP}`]: postAgencyJobActionSettingGroupValidator,
    [`PUT_${agencyJobActionSettingGroups.PUT_AGENCYJOBACTIONSETTINGGROUP}`]: putAgencyJobActionSettingGroupValidator,
    [`PATCH_${agencyJobActionSettingGroups.PATCH_AGENCYJOBACTIONSETTINGGROUP}`]:
        patchAgencyJobActionSettingGroupValidator
    //import-path-configuration
};
