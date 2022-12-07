import { jobs } from '../../routes/urls';
import { jobSalesAgents } from '../../routes/urls';
import { contracts } from '../../routes/urls';
import { agencyJobProgressStages } from '../../routes/urls';
import { agencyJobActionSettings } from '../../routes/urls';
import { agencyJobProgressStageStates } from '../../routes/urls';
import { jobProgresses } from '../../routes/urls';
import { jobProgressEvalutions } from '../../routes/urls';
import { jobProgressFlows } from '../../routes/urls';
import { agencyJobActionSettingActionTransitions } from '../../routes/urls';
import { jobActionSettingPermissionAgencyRoles } from '../../routes/urls';
import { agencyJobActionSettingGroups } from '../../routes/urls';
//import-urls

import { postJobValidator } from '../schemas/job/postJob';
import { putJobValidator } from '../schemas/job/putJob';
import { patchJobValidator } from '../schemas/job/patchJob';
import { postJobSalesAgentValidator } from '../schemas/jobSalesAgent/postJobSalesAgent';
import { putJobSalesAgentValidator } from '../schemas/jobSalesAgent/putJobSalesAgent';
import { patchJobSalesAgentValidator } from '../schemas/jobSalesAgent/patchJobSalesAgent';
import { postContractValidator } from '../schemas/contract/postContract';
import { putContractValidator } from '../schemas/contract/putContract';
import { patchContractValidator } from '../schemas/contract/patchContract';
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
import { postJobProgressEvalutionValidator } from '../schemas/jobProgressEvalution/postJobProgressEvalution';
import { putJobProgressEvalutionValidator } from '../schemas/jobProgressEvalution/putJobProgressEvalution';
import { patchJobProgressEvalutionValidator } from '../schemas/jobProgressEvalution/patchJobProgressEvalution';
import { postJobProgressFlowValidator } from '../schemas/jobProgressFlow/postJobProgressFlow';
import { putJobProgressFlowValidator } from '../schemas/jobProgressFlow/putJobProgressFlow';
import { patchJobProgressFlowValidator } from '../schemas/jobProgressFlow/patchJobProgressFlow';
import { postAgencyJobActionSettingActionTransitionValidator } from '../schemas/agencyJobActionSettingActionTransition/postAgencyJobActionSettingActionTransition';
import { putAgencyJobActionSettingActionTransitionValidator } from '../schemas/agencyJobActionSettingActionTransition/putAgencyJobActionSettingActionTransition';
import { patchAgencyJobActionSettingActionTransitionValidator } from '../schemas/agencyJobActionSettingActionTransition/patchAgencyJobActionSettingActionTransition';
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
    [`POST_${contracts.POST_CONTRACT}`]: postContractValidator,
    [`PUT_${contracts.PUT_CONTRACT}`]: putContractValidator,
    [`PATCH_${contracts.PATCH_CONTRACT}`]: patchContractValidator,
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
    [`POST_${jobProgressEvalutions.POST_JOBPROGRESSEVALUTION}`]: postJobProgressEvalutionValidator,
    [`PUT_${jobProgressEvalutions.PUT_JOBPROGRESSEVALUTION}`]: putJobProgressEvalutionValidator,
    [`PATCH_${jobProgressEvalutions.PATCH_JOBPROGRESSEVALUTION}`]: patchJobProgressEvalutionValidator,
    [`POST_${jobProgressFlows.POST_JOBPROGRESSFLOW}`]: postJobProgressFlowValidator,
    [`PUT_${jobProgressFlows.PUT_JOBPROGRESSFLOW}`]: putJobProgressFlowValidator,
    [`PATCH_${jobProgressFlows.PATCH_JOBPROGRESSFLOW}`]: patchJobProgressFlowValidator,
    [`POST_${agencyJobActionSettingActionTransitions.POST_AGENCYJOBACTIONSETTINGACTIONTRANSITION}`]:
        postAgencyJobActionSettingActionTransitionValidator,
    [`PUT_${agencyJobActionSettingActionTransitions.PUT_AGENCYJOBACTIONSETTINGACTIONTRANSITION}`]:
        putAgencyJobActionSettingActionTransitionValidator,
    [`PATCH_${agencyJobActionSettingActionTransitions.PATCH_AGENCYJOBACTIONSETTINGACTIONTRANSITION}`]:
        patchAgencyJobActionSettingActionTransitionValidator,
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
